/**
 * Table-of-contents scrollspy for the legal pages (terms, privacy).
 * Highlights the section currently being read in the sticky contents nav.
 * Pure enhancement — the links are ordinary anchors and work without JS.
 */

export function initToc(): void {
  const toc = document.querySelector<HTMLElement>('[data-toc]');
  if (!toc) return;
  const links = Array.from(toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  if (!links.length) return;

  const sections = links
    .map((a) => document.getElementById(decodeURIComponent(a.getAttribute('href')!.slice(1))))
    .filter((el): el is HTMLElement => el !== null);
  if (!sections.length) return;

  const setActive = (id: string): void => {
    for (const a of links) {
      const match = decodeURIComponent(a.getAttribute('href')!.slice(1)) === id;
      a.classList.toggle('is-current', match);
      if (match) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };

  // Pick whichever tracked section is closest above the reading line.
  const readingLine = (): void => {
    const line = window.innerHeight * 0.3;
    let current = sections[0]!.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    }
    // At the very bottom, force the last section active.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1]!.id;
    }
    setActive(current);
  };

  let ticking = false;
  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      readingLine();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  // Instant feedback when a contents link is followed (before any scroll event).
  window.addEventListener('hashchange', onScroll);
  readingLine();
}
