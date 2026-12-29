'use strict';

const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const lists = require('../src/_data/paginatedLists');
const { createRelatedGames } = require('../scripts/lib/related-games');
const tags = require('../src/_data/tags');
const html = path => fs.readFileSync('dist' + path + 'index.html', 'utf8');

test('related games prioritize mechanics and stay stable across imports', () => {
    const games = ['timing', 'memory', 'sports', 'rhythm', 'drawing', 'timing'].map((tag, i) => ({
        slug: 'game-' + i, category: 'arcade', tags: [tag]
    }));
    const related = createRelatedGames(games, tags);
    const reversed = createRelatedGames([...games].reverse(), tags);
    const linked = new Set();
    for (const game of games) {
        const list = related(game);
        expect(list).toEqual(reversed(game));
        expect(new Set(list).size).toBe(4);
        expect(list).not.toContain(game);
        list.forEach(item => linked.add(item));
    }
    expect(linked.size).toBe(games.length);
    expect(related(games[0])[0]).toBe(games[5]);
});

test('AI recommendations respect specific labels and limited candidates', () => {
    const aiGame = (slug, type) => ({ slug, category: 'puzzle', tags: [], ai: { types: [type] } });
    const current = aiGame('a', 'ai-gameplay');
    const general = aiGame('b', 'ai-designated');
    const similar = aiGame('c', 'ai-gameplay');
    const ordinary = { slug: 'd', category: 'action', tags: [] };
    const related = createRelatedGames([current, general, similar, ordinary], tags);
    expect(related(current)).toEqual([similar, general]);
    expect(related(ordinary)).toEqual([]);
});

test('jam entries explain the game instead of server setup', () => {
    for (const [slug, mechanic] of Object.entries({
        wasteworld: /filtration/i, 'orbital-golfing': /gravity/i, 'beat-bricks': /rhythm/i
    })) {
        const page = html('/game/' + slug + '/');
        expect(page.match(/Express routes|Heroku WebApp|module\.exports/)).toBeNull();
        expect(page).toMatch(mechanic);
        expect(page).toContain('– How to Play | ArcadeBloom</title>');
    }
});

test('category and tag sharing metadata follows the visible list', () => {
    for (const p of [...lists.categoryPages, ...lists.tagPages]) {
        const page = html(p.href);
        const title = page.match(/<title>(.*?)<\/title>/)[1];
        expect(title.includes('Page ' + p.page), p.href).toBe(!p.isFirst);
        for (const field of ['og:title', 'twitter:title']) {
            expect(page.includes(field + '" content="' + title + '"'), p.href).toBe(true);
        }
        const description = page.match(/name="description" content="([^"]+)"/)[1];
        for (const field of ['og:description', 'twitter:description']) {
            expect(page.includes(field + '" content="' + description + '"'), p.href).toBe(true);
        }
    }
});

test('sitemap HTML links reach every game from home without scripts or pagination', () => {
    const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
    const paths = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
        .map(match => new URL(match[1]).pathname).filter(path => path.endsWith('/')));
    const reached = new Set(['/']);
    for (const path of reached) {
        const page = html(path).replace(/<(script|template|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
        for (const [, href] of page.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/gi)) {
            if (paths.has(href) && href !== path) reached.add(href);
        }
    }
    expect([...paths].filter(path => path.startsWith('/game/') && !reached.has(path))).toEqual([]);
});
