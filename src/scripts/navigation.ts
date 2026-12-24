/**
 * Site-wide navigation behaviour: header state, full-screen overlay,
 * focus management, keyboard support. Progressive enhancement only —
 * every link works without this script.
 */

export function initNavigation(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const overlay = document.querySelector<HTMLElement>('[data-nav-overlay]');
  if (!toggle || !overlay) return;

  let open = false;
  let lastFocus: HTMLElement | null = null;

  const focusables = (): HTMLElement[] =>
    Array.from(
      overlay.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  const setOpen = (next: boolean): void => {
    open = next;
    toggle.setAttribute('aria-expanded', String(next));
    header?.classList.toggle('is-open', next);
    document.body.classList.toggle('nav-open', next);

    if (next) {
      lastFocus = document.activeElement as HTMLElement;
      overlay.hidden = false;
      // Next frame so the transition runs; focus only once the overlay is
      // actually rendered (visibility:hidden elements cannot take focus).
      requestAnimationFrame(() => {
        overlay.classList.add('is-open');
        const first = focusables()[0];
        first?.focus({ preventScroll: true });
      });
    } else {
      overlay.classList.remove('is-open');
      const onEnd = (e: TransitionEvent): void => {
        if (e.propertyName === 'opacity') {
          overlay.hidden = true;
          overlay.removeEventListener('transitionend', onEnd);
        }
      };
      overlay.addEventListener('transitionend', onEnd);
      // Fallback if transitionend never fires
      window.setTimeout(() => {
        if (!open) overlay.hidden = true;
      }, 700);
      lastFocus?.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', () => setOpen(!open));

  // Close on link activation
  overlay.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });

  // Keyboard: Escape closes, Tab cycles within the dialog
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Header state: solid after the top; chrome hides while scrolling down
  // (past the hero) and reveals on the way back up. Never while the overlay
  // is open, and never under reduced motion.
  let lastY = window.scrollY;
  const onScroll = (): void => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || open) {
      header?.classList.remove('is-hidden');
      lastY = y;
      return;
    }
    const delta = y - lastY;
    if (Math.abs(delta) > 6) {
      if (y < 160 || delta < 0) header?.classList.remove('is-hidden');
      else header?.classList.add('is-hidden');
      lastY = y;
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}
