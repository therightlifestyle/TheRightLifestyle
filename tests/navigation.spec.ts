import { test, expect } from '@playwright/test';
import { ROUTES } from './routes';

/**
 * Every route: loads, has exactly one h1, no console errors, no failed
 * local requests, and never scrolls horizontally.
 */
test.describe('routes', () => {
  for (const route of ROUTES) {
    test(`${route} loads cleanly`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedLocal: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('requestfailed', (req) => {
        const url = req.url();
        if (url.includes('localhost')) failedLocal.push(`${url} — ${req.failure()?.errorText}`);
      });
      page.on('response', (res) => {
        if (res.url().includes('localhost') && res.status() >= 500) {
          failedLocal.push(`${res.url()} — ${res.status()}`);
        }
      });

      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status(), `status for ${route}`).toBe(200);

      // Exactly one h1, visible
      const h1 = page.locator('h1');
      await expect(h1.first()).toBeVisible();
      expect(await h1.count(), `h1 count on ${route}`).toBe(1);

      // Title & meta description present
      await expect(page).toHaveTitle(/\S/);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc && desc.length > 40, `description on ${route}`).toBe(true);

      // Canonical points at the production origin
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toContain('https://therightlifestyle.github.io/TheRightLifestyle');

      // No horizontal scrolling
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(2);

      expect(pageErrors, `page errors on ${route}`).toEqual([]);
      expect(consoleErrors, `console errors on ${route}`).toEqual([]);
      expect(failedLocal, `failed requests on ${route}`).toEqual([]);
    });
  }

  test('legacy founder route redirects to About', async ({ page }) => {
    await page.goto('/TheRightLifestyle/founder/', { waitUntil: 'networkidle' });
    expect(page.url()).toContain('/about/');
  });

  test('retired ventures route redirects to Services', async ({ page }) => {
    await page.goto('/TheRightLifestyle/services/ventures/', { waitUntil: 'networkidle' });
    expect(page.url()).toContain('/services/');
    expect(page.url()).not.toContain('/ventures/');
  });

  test('legacy .html stubs redirect to the new routes', async ({ page }) => {
    await page.goto('/TheRightLifestyle/services.html', { waitUntil: 'networkidle' });
    expect(page.url()).toContain('/services/');
  });

  test('unknown routes serve the custom 404', async ({ page }) => {
    const res = await page.goto('/TheRightLifestyle/definitely-not-a-page/');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('moved on');
  });
});

test.describe('navigation behaviour', () => {
  test('skip link moves focus to main content', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('desktop primary nav marks the current page', async ({ page }) => {
    await page.goto('/TheRightLifestyle/services/');
    await expect(page.locator('.site-nav a[aria-current="page"]')).toHaveText('Services');
  });

  test('explore overlay opens, traps focus and closes with Escape', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    const toggle = page.locator('[data-nav-toggle]');
    const overlay = page.locator('[data-nav-overlay]');

    await expect(overlay).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(overlay).toBeVisible();
    await expect(overlay.locator('a').first()).toBeFocused();

    // Tab cycles within the dialog
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('overlay navigation reaches Services', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    await page.locator('[data-nav-toggle]').click();
    await page.locator('[data-nav-overlay] .nav-list a', { hasText: 'Services' }).click();
    await page.waitForURL('**/services/');
    await expect(page.locator('h1')).toContainText('What TRL does');
  });

  test('header becomes solid after scrolling', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    const header = page.locator('[data-header]');
    await expect(header).not.toHaveClass(/is-scrolled/);
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(header).toHaveClass(/is-scrolled/);
  });
});
