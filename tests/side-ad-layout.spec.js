const { test, expect } = require('@playwright/test');

test('catalogue rails fit both desktop sizes and the single-rail layout', async ({ page }) => {
    await page.route('https://pagead2.googlesyndication.com/**', route => route.fulfill({ body: '', contentType: 'application/javascript' }));
    for (const path of ['/', '/game/hextris/', '/new/', '/ai-games/']) {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(path);
        for (const width of [1440, 1646, 1920, 1439, 1280, 1279, 1024]) {
            await page.setViewportSize({ width, height: 900 });
            const adWidth = width >= 1440 ? 160 : 120;
            await expect(page.locator('.game-side-ad:visible')).toHaveCount(width >= 1280 ? 2 : 1);
            await expect(page.locator('.game-side-ad--right:visible ins')).toHaveCSS('width', adWidth + 'px');
            await expect.poll(() => page.evaluate(() => {
                const rail = side => Array.from(document.querySelectorAll('.game-side-ad--' + side))
                    .find(el => !el.hidden)?.getBoundingClientRect();
                const left = rail('left');
                const right = rail('right');
                const content = document.querySelector('#main').firstElementChild.getBoundingClientRect();
                const footer = document.querySelector('footer > div').getBoundingClientRect();
                return right && right.right <= document.documentElement.clientWidth - 12
                    && (!left || (left.left >= 12 && left.right + 28 <= Math.min(content.left, footer.left)))
                    && right.left - 28 >= Math.max(content.right, footer.right)
                    && document.documentElement.scrollWidth === document.documentElement.clientWidth;
            })).toBe(true);
        }
        await page.setViewportSize({ width: 1023, height: 900 });
        await expect(page.locator('.game-side-ad:visible')).toHaveCount(0);
    }
});

test('zooming back and forth requests each slot only once', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('/game/hextris/');
    const requests = () => page.evaluate(() => window.adsbygoogle.length);
    await expect.poll(requests).toBe(3);
    for (const width of [1646, 1024, 390, 1366, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(page.locator('.game-side-ad:visible')).toHaveCount(width < 1024 ? 0 : width < 1280 ? 1 : 2);
        await expect.poll(requests).toBe(5);
    }
});

test('rails follow content edges and use available space below 1600px', async ({ page }) => {
    await page.route('https://pagead2.googlesyndication.com/**', route => route.fulfill({ body: '', contentType: 'application/javascript' }));
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('/about/');
    await expect(page.locator('.game-side-ad')).toHaveCount(2);
    for (const width of [1366, 2560]) {
        await page.setViewportSize({ width, height: 900 });
        await expect.poll(() => page.evaluate(() => {
            const content = document.querySelector('#main').firstElementChild;
            const rect = content.getBoundingClientRect();
            const style = getComputedStyle(content);
            const left = document.querySelector('.game-side-ad--left:not([hidden])')?.getBoundingClientRect();
            const right = document.querySelector('.game-side-ad--right:not([hidden])')?.getBoundingClientRect();
            if (!left || !right) return [];
            return [Math.round(rect.left + parseFloat(style.paddingLeft) - left.right),
                Math.round(right.left - rect.right + parseFloat(style.paddingRight))];
        })).toEqual([28, 28]);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('.game-side-ad:visible')).toHaveCount(0);
});

test('mobile detail banner stays clear of Play and collapses when unfilled', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/game/hextris/');
    const banner = page.locator('.game-notes ~ #game-inline-ad');
    await expect(banner.locator('ins[data-ad-slot="7984158181"][data-ad-format="horizontal"]')).toHaveCount(1);
    await expect(page.locator('#game-inline-ad ~ section .home-grid')).toHaveCount(1);
    await expect(page.locator('.game-side-ad')).toHaveCount(0);
    await banner.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(banner).toBeInViewport();
    await expect(page.locator('.game-dock')).toBeHidden();
    await banner.locator('ins').evaluate(el => el.dataset.adStatus = 'unfilled');
    await expect(banner).toBeHidden();
    await expect(page.locator('.game-dock')).toBeVisible();
});
