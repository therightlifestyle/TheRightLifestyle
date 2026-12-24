/**
 * Staged reveals, signature draw, magnetic pointer, hero parallax.
 * All effects are additive: content is fully visible without this script,
 * and everything is disabled under prefers-reduced-motion.
 */

const reduced = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initMotion(): void {
  if (reduced()) return;

  document.documentElement.classList.add('js-reveal');

  // ── Staged scroll reveals ────────────────────────────────────────────
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el, i) => {
    // Light stagger inside shared parents
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute('data-reveal'))
      : [];
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty('--reveal-delay', `${Math.min(idx * 90, 450)}ms`);
    void i;
    io.observe(el);
  });

  // ── Signature draw ───────────────────────────────────────────────────
  document.querySelectorAll<HTMLElement>('.sig-draw').forEach((el) => {
    const sio = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            sio.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    sio.observe(el);
  });

  // ── Magnetic desktop pointer (fine pointers only) ────────────────────
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  // ── Hero parallax (pointer depth on the convergence stage) ───────────
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  if (stage && fine) {
    const hero = stage.closest<HTMLElement>('.hero');
    hero?.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      stage.style.transform = `translate(${px * 14}px, ${py * 10}px)`;
    });
    hero?.addEventListener('pointerleave', () => {
      stage.style.transform = '';
    });
  }

  // Scroll depth: subtle drift on the stage while the hero is in view
  if (stage) {
    let ticking = false;
    const onScroll = (): void => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          stage.style.setProperty('--scroll-drift', `${y * 0.06}px`);
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}
