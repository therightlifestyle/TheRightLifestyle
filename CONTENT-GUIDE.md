# TRL — Content Guide (read this before adding anything)

This site is **data-driven**: you never edit page layouts to add a person, a
price or a quote. You fill in one data file, preview, run the checks, publish.
If a piece of information is missing, its section is **hidden automatically** —
visitors never see placeholders, and nothing is ever invented for you.

Golden rule: **publish only what is real and verified.** Testimonials need the
person's permission. Prices must be prices you will actually honour as a
starting point (every project is still quoted individually in writing).

## Where everything lives

| To update…            | Edit this file                                  |
| --------------------- | ----------------------------------------------- |
| Founder name/bio/photo | `src/data/siteContent.ts` → `founder`           |
| Starting-from prices  | `src/data/siteContent.ts` → `priceGuide`        |
| Testimonials          | `src/data/siteContent.ts` → `testimonials`      |
| Portfolio entries     | `src/data/projects.ts`                          |
| Services & process    | `src/data/services.ts`, `src/data/process.ts`   |
| FAQs                  | `src/data/faqs.ts`                              |
| Brand/contact facts   | `src/data/brand.ts`                             |

## 1. Add the founder (About page)

In `src/data/siteContent.ts`, fill `founder`:

```ts
export const founder: FounderInfo = {
  name: 'Your Full Name',               // exactly as published
  role: 'Founder, TRL',
  bio: [
    'One true paragraph…',
    'A second paragraph if needed…',
  ],
  photo: '/images/founder.jpg',          // optional
  photoAlt: 'Portrait of Your Full Name',
};
```

- Photo: copy your image to `public/images/founder.jpg` first (landscape
  ~1600×1000 works best), then set `photo`. No photo? Omit the line — the
  section still shows, text-only.
- Published automatically: a *The founder* section on `/about/`, plus
  Person/founder structured data (SEO) — no other code changes needed.

## 2. Add starting-from prices (Pricing page)

In `priceGuide`, set `startingFrom` on an item with the exact published
wording, e.g.:

```ts
{
  area: 'Technology',
  title: 'Websites & digital presence',
  description: '…',
  startingFrom: 'PKR 45,000',   // ← verified by you, never guessed
  note: 'final scope confirmed in writing',  // optional
  href: '/services/technology/',
}
```

- Items **without** `startingFrom` stay hidden. The whole *Pricing guide*
  section appears only when at least one price is set.
- Wording: “Starting from …” means final fixed price is still agreed per
  project in the written proposal. Do not turn these into packages.

## 3. Add a testimonial (Work page)

```ts
export const testimonials: Testimonial[] = [
  {
    quote: 'The exact words, with permission to publish.',
    name: 'Client Name',
    role: 'Business type — City',
  },
];
```

Only real quotes, only with permission. The *Client words* section and the
Work page “Testimonials” fact appear automatically.

## 4. Add a portfolio entry (Work page)

Copy an existing entry in `src/data/projects.ts` and edit every field:

- `label` + `status`: `Live project`/`live`, `Concept demonstration`/`dev`,
  or `Deliverable template`/`request` — never upgrade a label you cannot prove.
- Facts must be true (type, stack, status). No invented client names/results.
- Images: `browser` (screenshot PNG in `public/images/`) or `figure`
  (artwork name from `assets-src/`; run `npm run assets` after adding source art).
- The homepage *Selected work* cards and the Work page update automatically.

## Before every publish — the 2-minute checklist

```bash
npm run verify   # astro check + build + validate + Playwright tests
```

All must pass. Then commit and push to `main` — GitHub Actions deploys.
Never edit `dist/` by hand; it is generated.

## Future upgrade: custom domain (do NOT do this halfway)

When you are ready for e.g. `therightlifestyle.pk`, it is **one coordinated
change**, then a full `npm run verify`:

1. Buy the domain; point its DNS to GitHub Pages (A/AAAA records for apex +
   `www` CNAME), add the bare domain in repo *Settings → Pages*.
2. `astro.config.mjs`: set `site` to the new origin and `base` to `'/'`
   (apex) — or keep the path only if you intentionally keep a subpath.
3. `src/utils/url.ts`: update the `canonical()` site origin to the new domain.
4. `scripts/validate.mjs`: update the `SITE` constant to the new origin+base.
5. `tests/`: routes/specs hard-code `/TheRightLifestyle/` — search & replace
   with the new base, and update `playwright.config.ts` if the base changes.
6. `README.md` badges/links, `public/robots.txt` sitemap URL (generated from
   `SITE`), and social profiles stay the same external links.
7. Email later: create `hello@<domain>` (hosting provider), then update
   `contact.email` in `src/data/brand.ts`, `public/.well-known/security.txt`
   Contact, and the `validate.mjs` security.txt expectation — together.

Until that day, stay on the GitHub Pages address. Partial migration is the
only way this breaks; the checklist above is the whole job.

## What “no error” means here

`npm run verify` passing = TypeScript/templates clean, every internal link
resolves, unique titles/canonicals, OG image under the correct base path,
JSON-LD valid, sitemap complete, security.txt unexpired, no placeholder
content in the build, no trackers/cookies/storage, plus Playwright:
routes, axe accessibility (WCAG A/AA), interactions and 320px→1440px layouts.
