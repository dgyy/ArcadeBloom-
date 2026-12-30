// ADR-0011: directory metadata controls public indexing; no gameplay assessment.
'use strict';
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const games = require('../src/_data/games.js');
const site = require('../src/_data/site.js');
const { createDirectoryPolicy, validateAiMetadata } = require('../scripts/lib/directory-policy.js');
const proxx = games.find((game) => game.slug === 'proxx');
const isIndexable = createDirectoryPolicy(games);

test('useful sourced content is indexable without an evidence record', () => {
    expect(createDirectoryPolicy([proxx])(proxx.sourceKey)).toBe(true);
    expect(createDirectoryPolicy([{ ...proxx, about: proxx.about + ' Controls vary depending on your device.' }])(proxx.sourceKey)).toBe(true);
});

test('missing attribution, short copy, placeholders and explicit exclusions stay noindex', () => {
    for (const override of [
        { sourceName: '' }, { sourceUrl: 'javascript:alert(1)' },
        { sourceUrl: 'https://arcadebloom.com/game/proxx/' },
        { about: 'Too short.' }, { howToPlay: 'Instructions pending.' },
        { about: proxx.about + ' Placeholder.' },
        { howToPlay: 'This game uses standard browser-game controls (keyboard, mouse, or touch). Open the game for details.' },
        { directoryStatus: 'draft' }, { directoryStatus: 'unlisted' },
    ]) {
        expect(createDirectoryPolicy([{ ...proxx, ...override }])(proxx.sourceKey)).toBe(false);
    }
});

test('unknown keys and duplicate source identities or URLs fail closed', () => {
    expect(isIndexable('unknown:game')).toBe(false);
    const policy = createDirectoryPolicy([proxx, { ...proxx, slug: 'copy' }]);
    expect(policy(proxx.sourceKey)).toBe(false);
    const duplicate = { ...proxx, slug: 'copy', sourceKey: 'url:duplicate' };
    const urls = createDirectoryPolicy([proxx, duplicate]);
    expect(urls(proxx.sourceKey)).toBe(false);
    expect(urls(duplicate.sourceKey)).toBe(false);
});

test('owner designation waives only AI disclosure and cannot certify specific uses', () => {
    const ai = { types: ['ai-designated'] };
    expect(validateAiMetadata(ai)).toEqual([]);
    const game = { ...proxx, ai };
    expect(createDirectoryPolicy([game])(game.sourceKey)).toBe(true);
    for (const override of [{ licence: '' }, { sourceUrl: '' }, { sourceName: '' }, { directoryStatus: 'draft' }]) {
        expect(createDirectoryPolicy([{ ...game, ...override }])(game.sourceKey)).toBe(false);
    }
    for (const type of ['ai-gameplay', 'ai-assisted', 'ai-designated']) {
        expect(validateAiMetadata({ types: [type, 'ai-designated'] }).length).toBeGreaterThan(0);
    }
    for (const type of ['ai-gameplay', 'ai-assisted']) {
        expect(validateAiMetadata({ types: [type] }).length).toBeGreaterThan(0);
    }
    expect(validateAiMetadata({ ...ai, note: 'Unverified creator claim.' }).length).toBeGreaterThan(0);
});

test('specific AI labels require creator disclosures and controlled types', () => {
    const ai = games.find((game) => game.slug === 'ai-dungeon').ai;
    expect(validateAiMetadata(ai)).toEqual([]);
    expect(validateAiMetadata({ ...ai, types: ['ai-gameplay', 'ai-assisted'] })).toEqual([]);
    expect(validateAiMetadata(undefined)).toEqual([]);
    for (const override of [
        { types: ['looks-ai'] }, { types: [] }, { types: ['ai-gameplay', 'ai-gameplay'] },
        { sourceUrl: 'javascript:alert(1)' }, { note: '' }, { checkedDate: '' }, { checkedDate: '2026-02-31' },
    ]) expect(validateAiMetadata({ ...ai, ...override }).length).toBeGreaterThan(0);
});

test('built robots and sitemap agree for every catalogue entry', () => {
    const root = path.resolve(__dirname, '../dist');
    const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
    let qualified = 0;
    let stubs = 0;
    for (const game of games) {
        const eligible = isIndexable(game.sourceKey);
        eligible ? qualified++ : stubs++;
        const html = fs.readFileSync(path.join(root, 'game', game.slug, 'index.html'), 'utf8');
        expect(html).toContain(`name="robots" content="${eligible ? 'index' : 'noindex'}, follow"`);
        expect(sitemap.includes(`/game/${game.slug}/</loc>`)).toBe(eligible);
    }
    expect(qualified).toBeGreaterThan(0);
    expect(stubs).toBe(0);
});

test('AI and submission landing pages respect thin-content and utility exclusions', async ({ page }) => {
    const qualifiedAiGames = games.filter((game) => game.ai && isIndexable(game.sourceKey));
    const aiIndexable = qualifiedAiGames.length >= site.minGamesPerTag;
    await page.goto('/ai-games/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', `${aiIndexable ? 'index' : 'noindex'}, follow`);
    await page.goto('/submit/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');

    const sitemap = fs.readFileSync(path.resolve(__dirname, '../dist/sitemap.xml'), 'utf8');
    expect(sitemap.includes('/ai-games/</loc>')).toBe(aiIndexable);
    expect(sitemap).not.toContain('/submit/</loc>');
});

test('public discovery hubs only expose content-qualified game records', async ({ page }) => {
    const retiredSlug = 'memorygame';
    for (const url of ['/', '/new/', '/category/puzzle/', '/search/']) {
        await page.goto(url);
        await expect(page.locator(`main a[href="/game/${retiredSlug}/"]`)).toHaveCount(0);
    }

    const searchIndex = (await page.locator('script').allTextContents()).find((text) => text.includes('var games ='));
    expect(searchIndex).toBeTruthy();
    expect(searchIndex).not.toContain(`"slug":"${retiredSlug}"`);
});

test('legacy Pages Functions return a real 410 response', async () => {
    for (const file of ['game-detail.js', 'game-detail.html.js', 'all-games.html.js']) {
        const module = await import(`../functions/${file}`);
        const response = module.onRequest();
        expect(response.status).toBe(410);
        expect(response.headers.get('X-Robots-Tag')).toBe('noindex');
    }
});

test('sitemap dates reflect verified game edits only', () => {
    const sitemap = fs.readFileSync(path.resolve(__dirname, '../dist/sitemap.xml'), 'utf8');
    const entries = sitemap.match(/<url>[\s\S]*?<\/url>/g);
    const verified = require('../src/_data/gameLastmod');
    const dated = entries.filter(entry => entry.includes('/game/') && entry.includes('<lastmod>'));
    expect(dated.length).toBeGreaterThan(0);
    const published = {};
    for (const entry of dated) {
        const slug = entry.match(/\/game\/([^/]+)\/<\/loc>/)?.[1];
        const game = games.find(item => item.slug === slug);
        expect(game, entry).toBeDefined();
        const date = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
        expect(date, entry).toBeDefined();
        expect(new Date(date).toISOString().slice(0, 10)).toBe(date);
        expect(date >= game.addedDate, entry).toBe(true);
        published[slug] = date;
    }
    expect(published).toEqual(Object.fromEntries(games
        .filter(game => isIndexable(game.sourceKey) && verified[game.slug])
        .map(game => [game.slug, verified[game.slug]])));
});

test('sitemap omits ignored priority and change frequency hints', () => {
    const sitemap = fs.readFileSync(path.resolve(__dirname, '../dist/sitemap.xml'), 'utf8');
    expect(sitemap).not.toContain('<priority>');
    expect(sitemap).not.toContain('<changefreq>');
});
