import { expect, test } from '@playwright/test';

/**
 * Upgrade coverage: WhatsApp FAB, FAQ live filter, enquiry form v2
 * (reply-to email, honeypot, inline errors, copy), legal TOC scrollspy,
 * and the direction-aware header.
 */

test.describe('WhatsApp floating action button', () => {
  test('appears after scrolling and hides again at the footer', async ({ page }) => {
    await page.goto('/TheRightLifestyle/services/technology/');
    const fab = page.locator('[data-wa-fab]');

    // Hidden at the top of the page.
    await expect(fab).toBeHidden();

    // Scroll into the page → visible, correct destination.
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5));
    await expect(fab).toBeVisible();
    await expect(fab).toHaveAttribute('href', /wa\.me\/923190091457/);

    // Footer on screen → tucked away so it never covers the final CTA.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(fab).toBeHidden();
  });

  test('is absent on the contact page (redundant there)', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');
    await expect(page.locator('[data-wa-fab]')).toHaveCount(0);
  });
});

test.describe('FAQ live filter', () => {
  test('narrows questions as you type and restores them when cleared', async ({ page }) => {
    await page.goto('/TheRightLifestyle/faq/');
    const filter = page.locator('[data-faq-filter]');
    const count = page.locator('[data-faq-count]');
    const items = page.locator('.faq__item');
    const total = await items.count();
    expect(total).toBeGreaterThan(5);

    // Everything visible initially.
    await expect(count).toContainText(`All ${total} questions`);

    await filter.fill('proposal');
    await expect(count).toContainText('match');
    const visible = await items.evaluateAll((els) => els.filter((el) => !el.hasAttribute('hidden')).length);
    expect(visible).toBeGreaterThan(0);
    expect(visible).toBeLessThan(total);

    // Nonsense query → empty state shown, all hidden.
    await filter.fill('zzzzqqq');
    await expect(count).toContainText('No questions match');
    await expect(page.locator('[data-faq-empty]')).toBeVisible();
    const none = await items.evaluateAll((els) => els.every((el) => el.hasAttribute('hidden')));
    expect(none).toBe(true);

    // Clear → everything back.
    await filter.fill('');
    await expect(count).toContainText(`All ${total} questions`);
    await expect(page.locator('[data-faq-empty]')).toBeHidden();
    const restored = await items.evaluateAll((els) => els.every((el) => !el.hasAttribute('hidden')));
    expect(restored).toBe(true);
  });
});

test.describe('enquiry form v2', () => {
  test('offers a reply-to email field and a honeypot that people cannot reach', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');

    // Reply-to email (optional but validated when present).
    const email = page.locator('#enq-email');
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('autocomplete', 'email');
    await expect(page.locator('#enq-phone')).toBeVisible();
    await expect(page.locator('#enq-timeline')).toBeVisible();
    await expect(page.locator('#enq-budget')).toBeVisible();
    await expect(page.locator('#enq-consent')).toBeVisible();

    // Honeypot: present for scripts, clipped to nothing and unfocusable for people.
    const hp = page.locator('#enq-company');
    await expect(hp).toHaveAttribute('tabindex', '-1');
    const hpBox = await page.locator('.form__hp').evaluate((el) => {
      const div = el as HTMLElement;
      return { aria: div.getAttribute('aria-hidden'), width: div.offsetWidth };
    });
    expect(hpBox.aria).toBe('true');
    expect(hpBox.width).toBeLessThanOrEqual(1);
    await expect(page.locator('.form__next')).toBeVisible();
  });

  test('shows inline errors instead of silently doing nothing', async ({ page }) => {
    await page.goto('/TheRightLifestyle/contact/');
    await page.fill('#enq-name', 'Inline Tester');
    await page.selectOption('#enq-interest', { index: 1 });
    await page.fill('#enq-message', 'Checking the error path.');
    await page.fill('#enq-email', 'not-an-email');
    await page.check('#enq-consent');

    await page.evaluate(() => {
      (window as unknown as { __opens: string[] }).__opens = [];
      window.open = ((url: string) => {
        (window as unknown as { __opens: string[] }).__opens.push(String(url));
        return null;
      }) as typeof window.open;
    });

    await page.locator('button[data-send="wa"]').click();

    const err = page.locator('#enq-email-error');
    await expect(err).toBeVisible();
    await expect(err).toContainText('email address');
    await expect(page.locator('#enq-email')).toHaveAttribute('aria-invalid', 'true');
    // Nothing was sent.
    const opens = await page.evaluate(() => (window as unknown as { __opens: string[] }).__opens);
    expect(opens).toHaveLength(0);
  });

  test('copies the assembled message to the clipboard', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/TheRightLifestyle/contact/');

    await page.fill('#enq-name', 'Copy Tester');
    await page.selectOption('#enq-interest', { index: 1 });
    await page.fill('#enq-message', 'Please copy this message verbatim.');
    await page.fill('#enq-email', 'copy@example.com');
    await page.fill('#enq-phone', '0311 7654321');
    await page.check('#enq-consent');

    await page.locator('[data-copy-message]').click();
    await expect(page.locator('[data-copy-status]')).toContainText(/copied/i);

    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain('Copy Tester');
    expect(text).toContain('copy@example.com');
    expect(text).toContain('0311 7654321');
    expect(text).toContain('Please copy this message verbatim.');
  });
});

test.describe('legal table of contents', () => {
  test('scrollspy marks the section being read', async ({ page }) => {
    await page.goto('/TheRightLifestyle/terms/');
    const toc = page.locator('[data-toc]');
    await expect(toc).toBeVisible();
    const links = toc.locator('a[href^="#"]');
    expect(await links.count()).toBeGreaterThan(4);

    // Jump to a later section via the contents link.
    const target = links.nth(4);
    const hash = (await target.getAttribute('href'))!.slice(1);
    await target.click();
    await expect(page).toHaveURL(new RegExp(`#${hash}$`));
    await expect(target).toHaveClass(/is-current/, { timeout: 10_000 });

    // Scroll deep into the page → the active entry follows.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight - window.innerHeight - 10));
    await page.waitForTimeout(300);
    const currents = toc.locator('a.is-current');
    expect(await currents.count()).toBe(1);
  });
});

test.describe('direction-aware header', () => {
  test('hides while scrolling down and returns on the way up', async ({ page }) => {
    await page.goto('/TheRightLifestyle/');
    const header = page.locator('.site-header');
    await expect(header).not.toHaveClass(/is-hidden/);

    // Scroll down past the hero → header slides away.
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(250);
    await expect(header).toHaveClass(/is-hidden/);

    // Scrolling up brings it straight back.
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(250);
    await expect(header).not.toHaveClass(/is-hidden/);

    // Reaching the top always shows it.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await expect(header).not.toHaveClass(/is-hidden/);
  });
});
