/**
 * Accessible FAQ accordion + live filter.
 * Uses buttons with aria-expanded; answers are reachable by keyboard and
 * the page remains fully readable without JS (the .no-js class keeps every
 * answer open). The filter narrows questions as you type and announces the
 * match count via a live region.
 */

export function initFaq(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-faq-q]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  });

  const filter = document.querySelector<HTMLInputElement>('[data-faq-filter]');
  if (!filter) return;
  const count = document.querySelector<HTMLElement>('[data-faq-count]');
  const empty = document.querySelector<HTMLElement>('[data-faq-empty]');
  const items = Array.from(document.querySelectorAll<HTMLElement>('.faq__item'));
  const total = items.length;
  const originalExpanded = Array.from(buttons).map((b) => b.getAttribute('aria-expanded') === 'true');

  filter.addEventListener('input', () => {
    const query = filter.value.trim().toLowerCase();
    let matches = 0;

    items.forEach((item, i) => {
      const hit = !query || (item.textContent ?? '').toLowerCase().includes(query);
      item.hidden = !hit;
      if (hit) {
        matches += 1;
        // While filtering, reveal the matching answers so the filter is useful.
        if (query) buttons[i]?.setAttribute('aria-expanded', 'true');
        else buttons[i]?.setAttribute('aria-expanded', String(originalExpanded[i] ?? false));
      }
    });

    if (count) {
      count.textContent = !query
        ? `All ${total} questions shown.`
        : matches === 0
          ? `No questions match “${filter.value.trim()}”.`
          : `${matches} of ${total} questions match “${filter.value.trim()}”.`;
    }
    if (empty) empty.hidden = matches !== 0 || !query;
  });
}
