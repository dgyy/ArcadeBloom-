'use strict';

// Only qualified games participate in the coverage cycles. Archive pages can
// still point into the public catalogue without influencing those cycles.
function createRelatedGames(publicGames, tags) {
    const gameplay = new Set(tags.filter(tag => tag.group === 'gameplay').map(tag => tag.slug));
    const key = game => [game.category, ...game.tags.filter(t => gameplay.has(t)).sort(), game.slug].join('/');
    const ordered = [...publicGames].sort((a, b) => key(a).localeCompare(key(b), 'en'));
    const groups = new Map();
    for (const game of ordered) {
        const group = game.ai ? 'ai' : game.category;
        if (!groups.has(group)) groups.set(group, []);
        groups.get(group).push(game);
    }

    // Reserve one link to the next game in each group so a popular cluster
    // cannot absorb all inbound links. Wrap the last game back to the first.
    const successor = new Map();
    for (const group of groups.values()) {
        if (group.length < 2) continue;
        group.forEach((game, i) => successor.set(game.slug, group[(i + 1) % group.length]));
    }

    return game => {
        const next = successor.get(game.slug);
        const candidates = game.ai ? groups.get('ai') || [] : ordered.filter(g => g.category === game.category);
        const origin = candidates.findIndex(g => g.slug === game.slug);
        // Break ties in cyclic order, independent of the import order.
        const ranked = [...candidates.slice(origin + 1), ...candidates.slice(0, origin + 1)]
            .filter(g => g.slug !== game.slug)
            .map(g => {
                let score = g.category === game.category ? 3 : 0;
                for (const tag of g.tags) {
                    if (game.tags.includes(tag)) score += gameplay.has(tag) ? 4 : 1;
                }
                for (const type of g.ai?.types || []) {
                    if (game.ai?.types.includes(type)) score += 2;
                }
                return { game: g, score };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
            .map(item => item.game);
        if (next && !ranked.includes(next)) ranked[3] = next;
        return ranked;
    };
}

module.exports = { createRelatedGames };
