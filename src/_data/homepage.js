const games = require('./games');
const tags = require('./tags');
const site = require('./site');
const { createDirectoryPolicy } = require('../../scripts/lib/directory-policy');
const { hostedPath } = require('../../scripts/lib/hosted-games');

const isPublic = createDirectoryPolicy(games);
const publicGames = games.filter((game) => isPublic(game.sourceKey));
const newest = (a, b) => b.addedDate.localeCompare(a.addedDate);
const illustrated = (a, b) => Number(Boolean(b.screenshots.length)) - Number(Boolean(a.screenshots.length)) || newest(a, b);
const localPicks = publicGames.filter(hostedPath);
const coverOrder = [
    'knight-dreams', 'hooping', 'mykonos-island-voxels', 'the-last-spartan',
    'poly-city-racer-turbo', 'bee-kind', 'exit-the-castle', 'litomysl-race', 'sokoban-projekti',
];
const covers = publicGames.filter((game) => !hostedPath(game) && game.screenshots.length);
const picks = [...new Set([
    ...coverOrder.map((slug) => covers.find((game) => game.slug === slug)).filter(Boolean),
    ...covers.sort(newest),
])].slice(0, 9);
const genres = site.categories.flatMap((category) => {
    const entries = publicGames.filter((game) => game.category === category.slug);
    if (entries.length < site.minGamesPerCategory) return [];
    return [{ ...category, games: entries.sort(illustrated).slice(0, 9) }];
});
const displayed = new Set([...localPicks, ...picks].map((game) => game.slug));
const latest = publicGames.filter((game) => !displayed.has(game.slug)).sort(newest).slice(0, 8);
latest.forEach((game) => displayed.add(game.slug));
const ai = publicGames.filter((game) => game.ai && !displayed.has(game.slug))
    .sort((a, b) => Number(b.ai.types.includes('ai-gameplay')) - Number(a.ai.types.includes('ai-gameplay')) || newest(a, b)).slice(0, 8);
const used = new Set([...displayed, ...ai.map((game) => game.slug)]);
const themes = [
    { slug: 'quick-fix', title: 'A little break. A new obsession.', description: 'Small games for your next spare moment.' },
    { slug: 'brain-burner', title: 'Give your brain something to do', description: 'Patterns, puzzles and satisfying little breakthroughs.' },
].flatMap((theme) => {
    const candidates = publicGames.filter((game) => game.tags.includes(theme.slug));
    if (candidates.length < site.minGamesPerTag) return [];
    const selected = candidates.filter((game) => !used.has(game.slug)).sort(illustrated).slice(0, 8);
    if (selected.length < 4) return [];
    selected.forEach((game) => used.add(game.slug));
    return [{ ...theme, games: selected }];
});

module.exports = {
    localPicks, genres, picks, latest, ai, themes,
    shortcuts: ['quick-fix', 'brain-burner', 'physics', 'sandbox', 'retro', 'text-based']
        .map((slug) => tags.find((tag) => tag.slug === slug))
        .filter((tag) => tag && publicGames.filter((game) => game.tags.includes(tag.slug)).length >= site.minGamesPerTag),
    more: publicGames.filter((game) => !used.has(game.slug)).sort(illustrated).slice(0, 12),
};
