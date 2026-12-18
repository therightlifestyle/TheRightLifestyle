/**
 * WhatsApp floating action button.
 * Appears once the visitor is into the page, tucks away while the footer is
 * on screen (so it never covers the final call to action or legal links).
 * Purely presentational — the link itself works with no JS at all.
 */

export function initFab(): void {
  const fab = document.querySelector<HTMLAnchorElement>('[data-wa-fab]');
  if (!fab) return;

  let footerVisible = false;
  const footer = document.querySelector('footer');
  if (footer) {
    const io = new IntersectionObserver(
      (entries) => {
        footerVisible = entries.some((e) => e.isIntersecting);
        update();
      },
      { threshold: 0 },
    );
    io.observe(footer);
  }

  const update = (): void => {
    const deepEnough = window.scrollY > Math.min(480, window.innerHeight * 0.5);
    fab.classList.toggle('is-visible', deepEnough && !footerVisible);
  };

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}
