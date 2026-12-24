# TRL — Content & Update Guide (read this before adding anything)

This site is **data-driven**: you never edit page layouts to add a quote or a
portfolio entry. You fill in a data file, preview, run the checks, publish.
If information is missing, its section is **hidden automatically** — visitors
never see placeholders, and nothing is ever invented for you.

## Locked brand decisions

- **Brand-led:** TRL publishes no founder profile, biography or photograph.
- **Four service pillars:** Business & Idea Development (`/services/business/`),
  Digital Presence & Creative (`/services/creative/`), Content & Visibility
  (`/services/content/`), AI & Technology (`/services/technology/`).
  The old `/services/ventures/` URL redirects to `/services/`.
- **Pricing:** individually scoped, fixed-price written proposals. No packages
  and no published prices until the owner approves real prices/deliverables.
- **TRL Lab:** genuine demonstrations only, always labelled
  (live project / concept demonstration / template / prototype).
  No invented clients, results, logos, testimonials or statistics.

## Where everything lives

| To update…            | Edit this file                                  |
| --------------------- | ----------------------------------------------- |
| Testimonials          | `src/data/siteContent.ts` → `testimonials`      |
| TRL Lab entries       | `src/data/projects.ts`                          |
| Services & pillars    | `src/data/services.ts` (one entry per pillar)   |
| Homepage capabilities | `src/data/services.ts` → `capabilityRows`       |
| Process / audiences   | `src/data/process.ts`                           |
| FAQs                  | `src/data/faqs.ts`                              |
| Brand/contact facts   | `src/data/brand.ts`                             |

## 1. Add a testimonial (Work page)

```ts
export const testimonials: Testimonial[] = [
  {
    quote: 'The exact words, with permission to publish.',
    name: 'Client Name',
    role: 'Business type — City',
  },
];
```

Only real quotes, only with permission. The *Client words* section appears
automatically. Empty array = section hidden.

## 2. Add a TRL Lab entry (Work page)

Copy an existing entry in `src/data/projects.ts` and edit every field:

- `label` + `status`: `Live project`/`live`, `Concept demonstration`/`dev`,
  or `Prototype demo`/`dev` — never upgrade a label you cannot prove.
- Facts must be true (type, stack, status). No invented client names/results.
- Images: `browser` (screenshot PNG in `public/images/`) or `figure`
  (artwork name from `assets-src/`; run `npm run assets` after adding source art).
- AI chat prototype: use `imageKind: 'chat'` and fill `demoChat` with fixed
  sample messages (`speaker: 'visitor' | 'assistant'`). It is a mockup —
  never describe it as connected or live.
- The homepage *TRL Lab* cards and the Work page update automatically.

## 3. Pricing — when packages are approved (future)

Until the owner approves verified package names, deliverables **and** prices,
the Pricing page stays individually-scoped with no package cards and no
amounts. When approved: add a data-driven package list (names, deliverables,
prices) in `src/data/siteContent.ts`, render it on `/pricing/` only from that
data, and keep “fixed price agreed in writing” wording. Never invent a price,
discount or deliverable to fill the page.

## 4. Contact form — how delivery really works

The static form has no backend and needs no account or API key. It validates
in the browser (including the required consent checkbox), assembles the
message, and opens the visitor’s own WhatsApp or email app with the text
ready — **delivery happens when the visitor presses send there**. Status
messages say exactly that; there is no fake “sent” success state, and nothing
is stored on the website (honeypot field deters simple scripts).

Appointment booking: no calendar is connected. The contact page says so
plainly and directs people to request times by WhatsApp. Do not add a booking
button or calendar link until a real booking destination exists; if one is
adopted later (e.g. a free booking page), link it from the contact rail and
test it end-to-end first.

## Before every publish — the 2-minute checklist

```bash
npm run verify   # astro check + build + validate + Playwright tests
```

All must pass. Then commit and push to `main` — GitHub Actions deploys.
Never edit `dist/` by hand; it is generated.

## Future upgrade: custom domain (do NOT do this halfway)

When ready for e.g. `therightlifestyle.pk`, it is **one coordinated change**,
then a full `npm run verify`:

1. Buy the domain; point its DNS to GitHub Pages (A/AAAA for apex + `www`
   CNAME), add the bare domain in repo *Settings → Pages*.
2. `astro.config.mjs`: set `site` to the new origin and `base` to `'/'`
   (apex) — or keep a subpath only if intentional.
3. `src/utils/url.ts`: update the `canonical()` site origin.
4. `scripts/validate.mjs`: update the `SITE` constant.
5. `tests/`: routes/specs hard-code `/TheRightLifestyle/` — search & replace
   with the new base; check `playwright.config.ts` too.
6. `README.md` badges/links; social profiles stay external.
7. Email later: create `hello@<domain>`, then update `contact.email` in
   `src/data/brand.ts`, `public/.well-known/security.txt` Contact, and the
   `validate.mjs` security.txt expectation — together.

## What “no error” means here

`npm run verify` passing = TypeScript/templates clean (0/0/0), every internal
link resolves, unique titles/canonicals, OG image under the correct base path,
JSON-LD valid, sitemap complete, security.txt unexpired, no placeholder
content in the build, no trackers/cookies/storage, plus Playwright: routes,
axe accessibility (WCAG A/AA), interactions and 320px→1440px layouts.
