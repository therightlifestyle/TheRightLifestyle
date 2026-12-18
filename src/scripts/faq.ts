/**
 * Accessible FAQ accordion. Uses buttons with aria-expanded; answers are
 * reachable by keyboard and the page remains fully readable without JS
 * (the .no-js class keeps every answer open).
 */

export function initFaq(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-faq-q]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  });
}
