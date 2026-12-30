const { test, expect } = require('@playwright/test');
const games = require('../src/_data/games');
const { createDirectoryPolicy } = require('../scripts/lib/directory-policy');
const qualifies = createDirectoryPolicy(games);

test('search reveals every qualified game without duplicates and restores a deep result', async ({ page }) => {
    await page.goto('/search/');
    const cards = page.locator('#search-results a');
    const more = page.locator('#search-more');
    await more.click();
    await more.click();
    await expect(cards).toHaveCount(72);
    await cards.last().click();
    await expect(page.locator('.game-action')).toBeVisible();
    await page.goBack();
    await expect(cards).toHaveCount(72);
    const expected = games.filter(g => qualifies(g.sourceKey)).map(g => '/game/' + g.slug + '/');
    for (let i = 72; i < expected.length; i += 24) await more.click();
    await expect(more).toBeHidden();
    expect(await cards.evaluateAll(links => links.map(link => link.getAttribute('href')).sort())).toEqual(expected.sort());
});

test('search round trip retains edited query and AI type, with a reset for empty results', async ({ page }) => {
    await page.goto('/search/');
    const input = page.locator('#search-q');
    await input.fill('dungeon');
    await page.locator('.search-filters label').filter({ hasText: 'AI in play' }).click();
    await page.locator('#search-results a[href="/game/ai-dungeon/"]').click();
    await page.getByRole('link', { name: 'Back to search results' }).click();
    await expect(input).toHaveValue('dungeon');
    await expect(page.locator('input[value="ai-gameplay"]')).toBeChecked();
    await input.fill('zzzzzzzzzzz');
    await page.getByText('Clear search and filters').click();
    await expect(input).toHaveValue('');
    await expect(page.locator('#search-more')).toBeVisible();
});

test('archive filters locally and does not lose records when cleared', async ({ page }) => {
    await page.goto('/catalogue/archive/');
    const input = page.locator('#archive-filter');
    const records = page.locator('.archive-list li:visible');
    const initial = await records.count();
    await input.fill('memorygame');
    await expect(page.locator('main a[href="/game/memorygame/"]')).toBeVisible();
    expect(await records.count()).toBeLessThan(initial);
    await input.clear();
    await expect(records).toHaveCount(initial);
});

test('small screens keep the AI shelf, mobile menu and memory board accessible', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/ai-games/');
    await expect(page.locator('#ai-gameplay .home-tile').first()).toBeInViewport();
    await page.locator('.mobile-nav summary').click();
    await page.locator('.mobile-nav a[href="/new/"]').click();
    await page.locator('a[rel="next"]').click();
    await expect(page).toHaveURL(/\/new\/2\/$/);
    for (const url of ['/category/racing-sports/', '/submit/', '/play/echo-vault/', '/play/pulse-lock/']) {
        await page.goto(url);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url).toBe(true);
    }
});
