const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const games = require('../src/_data/games');
const site = require('../src/_data/site');
const { createDirectoryPolicy } = require('../scripts/lib/directory-policy');

test('every tag link in built game pages has a destination', () => {
    const root = path.resolve(__dirname, '../dist');
    for (const slug of fs.readdirSync(path.join(root, 'game'))) {
        const html = fs.readFileSync(path.join(root, 'game', slug, 'index.html'), 'utf8');
        for (const match of html.matchAll(/href="(\/tag\/[^"?#]+)"/g)) {
            expect(fs.existsSync(path.join(root, match[1], 'index.html')), match[1]).toBe(true);
        }
    }
});

test('navigation respects category threshold after pruning', async ({ page }) => {
    await page.goto('/');
    const eligible = createDirectoryPolicy(games);
    for (const { slug } of site.categories) {
        const count = games.filter(game => game.category === slug && eligible(game.sourceKey)).length;
        const link = page.locator(`footer a[href="/category/${slug}/"]`);
        if (count >= site.minGamesPerCategory) {
            await expect(link).toBeVisible();
        } else {
            await expect(link).toHaveCount(0);
        }
    }
});

test('directory lists contain no inline advertisement slots', async ({ page }) => {
    for (const route of ['/', '/featured/', '/new/', '/category/arcade/']) {
        await page.goto(route);
        await expect(page.locator('main ins.adsbygoogle')).toHaveCount(0);
        await expect(page.locator('#game-inline-ad')).toHaveCount(0);
    }
});
