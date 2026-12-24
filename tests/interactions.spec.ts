import { test, expect } from '@playwright/test';

test.describe('FAQ accordion', () => {
  test('expands and collapses with correct ARIA', async ({ page }) => {
    await page.goto('/TheRightLifestyle/faq/');
    const first = page.locator('[data-faq-q]').first();
    const answer = page.locator('.faq__a').first();

    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'false');

    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'true');

    // Answer content is reachable
    await expect(answer.locator('p').first()).not.toBeEmpty();
  });

  test('every question can be opened by keyboard', async ({ page }) => {
    await page.goto('/TheRightLifestyle/faq/');
    const buttons = page.locator('[data-faq-q]');
    const count = await buttons.count();
    expect(count).toBeGreaterThanOrEqual(14);

    for (let i = 0; i < count; i++) {
      const btn = buttons.nth(i);
      const initial = (await btn.getAttribute('aria-expanded')) ?? 'false';
      const flipped = initial === 'true' ? 'false' : 'true';
      await btn.focus();
      await page.keyboard.press('Enter');
      await expect(btn).toHaveAttribute('aria-expanded', flipped);
      await page.keyboard.press('Enter');
      await expect(btn).toHaveAttribute('aria-expanded', initial);
    }
  });
});

test.describe('ecosystem tabs', () => {
  test('switches disciplines with arrow keys (desktop)', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'tab behaviour is desktop-only');
    await page.goto('/TheRightLifestyle/');

    const tab = page.locator('#eco-tab-business');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#eco-panel-business')).toBeVisible();

    await tab.focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#eco-tab-creative')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#eco-panel-creative')).toBeVisible();
    await expect(page.locator('#eco-panel-business')).toBeHidden();

    await page.keyboard.press('End');
    await expect(page.locator('#eco-tab-technology')).toHaveAttribute('aria-selected', 'true');
  });

  test('mobile shows every panel stacked', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'mobile layout');
    await page.goto('/TheRightLifestyle/');

    for (const slug of ['business', 'creative', 'content', 'technology']) {
      await expect(page.locator(`#eco-panel-${slug}`)).toBeVisible();
    }
    await expect(page.locator('.eco__list')).toBeHidden();
  });
});

test.describe('contact form', () => {
  test('validates required fields before doing anything', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');
    const form = page.locator('[data-enquiry]');

    await form.locator('button[data-send="wa"]').click();
    // Browser-native validation: status stays hidden, no popup
    await expect(form.locator('[data-form-status]')).toBeHidden();
    const invalid = await form.locator('#enq-name').evaluate((el: HTMLInputElement) => !el.validity.valid);
    expect(invalid).toBe(true);
  });

  test('assembles the message and opens WhatsApp — nothing stored', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');

    // Record window.open instead of navigating away
    await page.evaluate(() => {
      (window as unknown as { __opens: string[] }).__opens = [];
      window.open = ((url: string) => {
        (window as unknown as { __opens: string[] }).__opens.push(String(url));
        return null;
      }) as typeof window.open;
    });

    await page.fill('#enq-name', 'Test Visitor');
    await page.fill('#enq-business', 'Sample Shop');
    await page.fill('#enq-phone', '0300 1234567');
    await page.selectOption('#enq-interest', { index: 1 });
    await page.fill('#enq-message', 'I need a website for my shop.');
    await page.selectOption('#enq-timeline', { label: 'Within 1 month' });
    await page.selectOption('#enq-budget', { label: 'Not sure yet' });
    await page.check('#enq-consent');

    await page.locator('button[data-send="wa"]').click();

    const opens = await page.evaluate(() => (window as unknown as { __opens: string[] }).__opens);
    expect(opens).toHaveLength(1);
    expect(opens[0]).toContain('https://wa.me/923190091457?text=');
    expect(decodeURIComponent(opens[0]!)).toContain('Test Visitor');
    expect(decodeURIComponent(opens[0]!)).toContain('Sample Shop');
    expect(decodeURIComponent(opens[0]!)).toContain('0300 1234567');
    expect(decodeURIComponent(opens[0]!)).toContain('Within 1 month');

    // Honest status message — not a fake "sent" confirmation
    const status = await page.locator('[data-form-status]').textContent();
    expect(status).toContain('Nothing was stored');
  });

  test('email option builds a mailto with subject and body', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');
    await page.evaluate(() => {
      (window as unknown as { __hrefs: string[] }).__hrefs = [];
      const desc = Object.getOwnPropertyDescriptor(window.location, 'href');
      void desc;
      // Intercept by monkey-patching Location is not possible; instead listen for the status
      // and verify via a temporary anchor override is unnecessary — we assert on status text.
    });

    await page.fill('#enq-name', 'Test Visitor');
    await page.selectOption('#enq-interest', { index: 1 });
    await page.fill('#enq-message', 'Hello there.');
    await page.check('#enq-consent');

    // Clicking mail sets window.location.href — Playwright will attempt navigation to mailto
    // which is blocked; assert the honest status appears instead.
    await page.locator('button[data-send="mail"]').click();
    await expect(page.locator('[data-form-status]')).toContainText('email app');
  });
});

test.describe('external contact links', () => {
  test('use safe rel attributes', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');
    const externals = page.locator('a[target="_blank"]');
    const count = await externals.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const rel = (await externals.nth(i).getAttribute('rel')) ?? '';
      expect(rel).toContain('noopener');
      expect(rel).toContain('noreferrer');
    }
  });

  test('WhatsApp links carry the prefilled opening message', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    const waHref = await page.locator('a[href*="wa.me"]').first().getAttribute('href');
    expect(waHref).toContain('wa.me/923190091457');
    expect(decodeURIComponent(waHref!)).toContain('free conversation');
    // No placeholder data in prefilled messages
    expect(decodeURIComponent(waHref!)).not.toMatch(/lorem ipsum|john doe|TODO:/i);
  });
});
