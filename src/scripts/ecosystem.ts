/**
 * Interactive four-discipline ecosystem (desktop tabs; stacked on mobile).
 * Without JS every panel stays visible. Tabs only activate on wide screens.
 */

export function initEcosystem(): void {
  const root = document.querySelector<HTMLElement>('[data-tabs]');
  if (!root) return;

  const wide = window.matchMedia('(min-width: 960px)');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  if (tabs.length === 0 || panels.length === 0) return;

  const apply = (): void => {
    if (wide.matches) {
      document.documentElement.classList.add('js-tabs');
      const selected =
        tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0]!;
      select(selected.id, false);
    } else {
      document.documentElement.classList.remove('js-tabs');
      tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
      panels.forEach((p) => {
        p.hidden = false;
      });
    }
  };

  const select = (id: string, focus = true): void => {
    tabs.forEach((t) => {
      const on = t.id === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus({ preventScroll: true });
    });
    panels.forEach((p) => {
      p.hidden = p.getAttribute('aria-labelledby') !== id;
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab.id, false));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next >= 0) {
        e.preventDefault();
        select(tabs[next]!.id);
      }
    });
  });

  wide.addEventListener('change', apply);
  apply();
}
