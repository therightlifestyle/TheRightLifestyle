import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ROUTES } from './routes';

/**
 * Automated accessibility checks (axe) across every page.
 * WCAG 2.0/2.1 A + AA rulesets.
 */
test.beforeEach(async ({ page }) => {
  // Deterministic styles for axe: reveals are fully visible under reduced
  // motion, so contrast checks never sample mid-fade text.
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test.describe('axe accessibility', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'chromium only');

  for (const route of ROUTES) {
    test(`${route} passes axe`, async ({ page }, testInfo) => {
      test.skip(
        testInfo.project.name === 'mobile',
        'run once on desktop — same DOM and rules',
      );

      await page.goto(route, { waitUntil: 'networkidle' });

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const violations = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
      }));

      expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
    });
  }

  test('reduced motion is respected', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/TheRightLifestyle/', { waitUntil: 'networkidle' });

    // Under reduced motion, reveal elements must be immediately visible
    const hidden = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
      return els.filter((el) => getComputedStyle(el).opacity === '0').length;
    });
    expect(hidden).toBe(0);
  });
});
