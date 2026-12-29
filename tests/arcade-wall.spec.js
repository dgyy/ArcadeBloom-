const { test, expect } = require('@playwright/test');

test('genre selection, random game and browser back keep the same shelf', async ({ page }) => {
    await page.setViewportSize({ width: 1360, height: 880 });
    await page.goto('/');
    await page.locator('[data-genre="puzzle"]').click();
    await expect(page.locator('#discover-title')).toHaveText('Puzzle');
    await expect(page.locator('.shelf-link')).toHaveAttribute('href', '/category/puzzle/');
    const links = await page.locator('.home-wall .cat-puzzle').evaluateAll(cards => cards.map(card => card.href));
    expect(links.length).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Surprise me' }).click();
    await expect(page.locator('.game-action')).toBeVisible();
    expect(links).toContain(page.url());
    await page.goBack();
    await expect(page.locator('[data-genre="puzzle"]')).toHaveAttribute('aria-current', 'true');

    await page.setViewportSize({ width: 390, height: 844 });
    const select = page.getByRole('combobox', { name: 'Filter games' });
    await expect(select).toHaveValue('puzzle');
    await select.selectOption('all');
    await expect(page.locator('#discover-title')).toHaveText('Pick a game');
});

test('mobile screenshot zoom and play shortcut work without leaving the detail page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/game/knight-dreams/');
    await expect(page.locator('.game-dock')).toBeHidden();
    await page.locator('.game-shots a').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('.game-dock a')).toBeVisible();
    await expect(page.locator('.game-dock a')).toHaveAttribute('href', await page.locator('.game-action a').getAttribute('href'));
});
