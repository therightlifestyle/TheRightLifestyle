# TRL — The Right Lifestyle

[![CI](https://github.com/therightlifestyle/TheRightLifestyle/actions/workflows/ci.yml/badge.svg)](https://github.com/therightlifestyle/TheRightLifestyle/actions/workflows/ci.yml)
[![Deploy](https://github.com/therightlifestyle/TheRightLifestyle/actions/workflows/deploy.yml/badge.svg)](https://github.com/therightlifestyle/TheRightLifestyle/actions/workflows/deploy.yml)
[![Pages](https://img.shields.io/badge/GitHub%20Pages-live-101820?logo=githubpages&logoColor=F2F0E9)](https://therightlifestyle.github.io/TheRightLifestyle/)

The definitive brand website for TRL, an independent creative & technology
brand. **Ideas deserve execution.**

Static, fast, self-contained: Astro + TypeScript (strict), design-token CSS
with logical properties, minimal vanilla JS, self-hosted fonts and images.
No trackers, no cookies, no browser storage, no CDN hotlinks.

## Commands

```bash
npm install          # dependencies
npm run dev          # dev server
npm run build        # static build → dist/
npm run preview      # serve dist/ locally (port 4321, base /TheRightLifestyle)
npm run check        # astro check (TypeScript + templates)
npm test             # Playwright: routes, accessibility (axe), interactions, viewports
npm run validate     # static QA: internal links, SEO shape, sitemap, identity scan
npm run verify       # check + build + validate + test
npm run assets       # regenerate public/images from assets-src/
```

## Testing

`npm test` runs `scripts/prepare-browser.mjs` first, which prefers a
Playwright-managed Chromium (installed in CI via `npx playwright install`)
and otherwise extracts the npm-bundled Chromium from `@sparticuz/chromium`
— so the suite runs even where Playwright's browser CDN is blocked.

Coverage:

- **Routes** — every page returns 200, one `h1`, unique title/description/canonical,
  no console errors, no horizontal overflow; legacy `.html` redirects and the
  custom 404 behave.
- **Accessibility** — axe (WCAG 2.0/2.1 A + AA) on all 16 routes, plus
  reduced-motion behaviour.
- **Interactions** — FAQ accordion (mouse + keyboard), ecosystem tabs
  (arrow keys / stacked on mobile), overlay navigation (focus trap, Escape),
  contact form (validation, WhatsApp/mailto assembly, nothing stored).
- **Viewports** — 320 → 1440 px: no horizontal scrolling, headings stay
  inside the viewport, mobile menu usable.

`npm run validate` additionally checks every internal link against `dist/`,
meta/OG/JSON-LD shape (incl. OG image under the base path), sitemap coverage,
robots/security.txt, a placeholder scan (no fake names, quotes, prices or
TODO markers in the published build), and that no trackers or third-party
requests crept in.

## Structure

```
src/
  pages/        16 routes (incl. Content pillar) + 404 + founder/ventures redirects
  components/   Logo, Seo, SiteHeader/Footer, HeroHome, Ecosystem, Art, …
  styles/       tokens → base → layout → chrome → ui → sections → motion
  data/         brand facts, nav, services, projects, FAQs, process,
                siteContent (testimonials only — brand-led, no founder profile)
  scripts/      navigation, motion, faq, ecosystem, enquiry (vanilla JS)
public/         robots.txt, security.txt, manifest, favicon, images/,
                legacy .html redirect stubs
scripts/        make-assets, make-legacy-redirects, prepare-browser, validate
tests/          Playwright specs (routes, a11y, interactions, viewports)
assets-src/     source artwork for scripts/make-assets.mjs
```

## Deployment (GitHub Pages, project site)

- `astro.config.mjs`: `site: https://therightlifestyle.github.io`,
  `base: '/TheRightLifestyle'`, `trailingSlash: 'always'`.
- `.github/workflows/deploy.yml` builds, checks, tests, validates and
  deploys `dist/` on every push to `main` (Settings → Pages → Source:
  **GitHub Actions**).
- Root-level `*.html` files are legacy redirects (noindex + meta refresh)
  for old deep links; `/founder/` redirects to `/about/` without exposing
  identity.

## Content rules

- Honest availability labels only: **Available now** (websites, AI &
  technology), **By request** (business, identity, content).
- Verified content only, data-driven in `src/data/siteContent.ts`
  (testimonials) and `src/data/projects.ts` (TRL Lab portfolio). Brand-led:
  no founder profile or photograph.
  Missing information hides its section — nothing is invented, and no
  placeholder material is ever published (enforced by `npm run validate`).
- No invented clients, prices, statistics or testimonials, ever.
- Free initial conversation; written proposals; no packages. Future package
  prices/deliverables may be published only when approved by the owner —
  never invented.
- English only for this release.
- See `CONTENT-GUIDE.md` before adding testimonial or portfolio material, and for the future custom-domain migration checklist.
