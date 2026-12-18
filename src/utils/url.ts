/** URL helpers that respect the GitHub Pages base path (/TheRightLifestyle). */

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Join an absolute site path with the configured base path. */
export function url(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${normalized === '/' ? '/' : normalized}`;
}

/** Canonical URL for SEO. */
export function canonical(path: string): string {
  const site = 'https://therightlifestyle.github.io';
  const p = path.startsWith('/') ? path : `/${path}`;
  const full = `${BASE}${p === '/' ? '/' : p}`;
  return `${site}${full}`;
}
