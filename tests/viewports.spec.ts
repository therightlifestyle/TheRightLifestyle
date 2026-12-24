import { test, expect } from '@playwright/test';

/**
 * Responsive QA across the required widths:
 * 320, 360, 390, 430, 768, 1024, 1280, 1440.
 * Asserts: no horizontal scrolling, no overlapping/clipped headings,
 * working mobile menu.
 */
const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440];
const PAGES = ['/', '/services/', '/services/technology/', '/work/', '/contact/', '/faq/'].map((p) => '/TheRightLifestyle' + p);

test.describe('viewports', () => {
  for (const width of WIDTHS) {
    test(`${width}px — no horizontal scroll on key pages`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });

      for (const path of PAGES) {
        await page.goto(path, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(150); // let fonts/layout settle

        const metrics = await page.evaluate(() => ({
          scrollW: document.documentElement.scrollWidth,
          clientW: document.documentElement.clientWidth,
        }));
        expect(
          metrics.scrollW - metrics.clientW,
          `overflow ${metrics.scrollW - metrics.clientW}px at ${width}px on ${path}`,
        ).toBeLessThanOrEqual(2);

        // h1 must not be clipped horizontally
        const h1 = page.locator('h1').first();
        const box = await h1.boundingBox();
        if (box) {
          expect(box.x, `h1 x at ${width}px on ${path}`).toBeGreaterThanOrEqual(-1);
          expect(
            box.x + box.width,
            `h1 right edge at ${width}px on ${path}`,
          ).toBeLessThanOrEqual(width + 1);
        }
      }
    });
  }

  test('mobile menu is usable at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/TheRightLifestyle/');

    const toggle = page.locator('[data-nav-toggle]');
    await expect(toggle).toBeVisible();

    // Touch target ≥ 40px
    const box = await toggle.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(40);

    await toggle.click();
    await expect(page.locator('[data-nav-overlay]')).toBeVisible();

    // Full-screen coverage
    const overlayBox = await page.locator('[data-nav-overlay]').boundingBox();
    expect(overlayBox?.height ?? 0).toBeGreaterThanOrEqual(700);

    // Large readable links
    const link = page.locator('[data-nav-overlay] .nav-list a').first();
    const linkBox = await link.boundingBox();
    expect(linkBox?.height ?? 0).toBeGreaterThanOrEqual(40);

    await page.locator('[data-nav-overlay] a', { hasText: 'Contact' }).first().click();
    await page.waitForURL('**/contact/');
  });

  test('desktop navigation hidden on small screens (no hover dependency)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/TheRightLifestyle/services/');
    await expect(page.locator('.site-nav')).toBeHidden();
    await expect(page.locator('[data-nav-toggle]')).toBeVisible();
  });
});
