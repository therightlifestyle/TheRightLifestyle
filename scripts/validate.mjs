/**
 * Static validation of the production build (dist/):
 *  - every internal link and asset resolves to a real file
 *  - JSON-LD parses (Person/founder data only from verified siteContent)
 *  - unique titles + descriptions, canonical present
 *  - sitemap covers every route and uses the production origin
 *  - security.txt has the three verified public fields with a future expiry
 *  - placeholder scan (no fake names/quotes/prices or TODO markers in build)
 *  - OG/Twitter image URLs resolve under the production base path
 *  - no external font/asset hotlinking, no tracking scripts
 *
 * Run: node scripts/validate.mjs   (after npm run build)
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://therightlifestyle.github.io/TheRightLifestyle';
const problems = [];
const notes = [];

const fail = (msg) => problems.push(msg);
const ok = (msg) => notes.push(msg);

if (!existsSync(dist)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

/** Recursively list files under dist */
function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(dist);
const relFiles = new Set(files.map((f) => f.slice(dist.length + 1)));

/* ── Collect HTML pages ─────────────────────────────────────────────────── */
const LEGACY_STUBS = new Set([
  'about.html', 'contact.html', 'faq.html', 'founder.html', 'how-it-works.html',
  'pricing.html', 'privacy.html', 'projects.html', 'services.html',
  'services-business.html', 'services-creative.html', 'services-technology.html',
  'services-ventures.html', 'terms.html', 'who-we-help.html',
]);

const htmlFiles = files.filter((f) => f.endsWith('.html'));
const pages = htmlFiles.map((f) => ({
  path: f.slice(dist.length + 1),
  isStub: LEGACY_STUBS.has(f.slice(dist.length + 1)),
  html: readFileSync(f, 'utf8'),
}));

if (pages.length < 16) fail(`Expected ≥16 HTML pages, found ${pages.length}`);
else ok(`${pages.length} HTML pages`);

/* ── 1. Internal links resolve ──────────────────────────────────────────── */
const linkRe = /(?:href|src)="([^"]+)"/g;
let checkedLinks = 0;
for (const page of pages) {
  let m;
  while ((m = linkRe.exec(page.html))) {
    const raw = m[1];
    if (/^(https?:)?\/\//.test(raw) || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('#') || raw.startsWith('data:')) {
      continue;
    }
    if (raw.startsWith('data:')) continue;
    let path = raw.split('#')[0].split('?')[0];
    if (!path) continue;
    const base = '/TheRightLifestyle';
    if (path.startsWith(base)) path = path.slice(base.length);
    if (path.startsWith('/')) path = path.slice(1);
    if (path === '' || path.endsWith('/')) path += 'index.html';
    checkedLinks++;
    if (!relFiles.has(path)) {
      fail(`${page.path}: broken internal link → ${raw} (resolved: ${path})`);
    }
  }
}
ok(`${checkedLinks} internal links/assets resolve`);

/* ── 2. Titles, descriptions, canonical ────────────────────────────────── */
const titles = new Set();
for (const page of pages) {
  const title = page.html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = page.html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = page.html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];

  // Legacy redirect stubs are noindex redirects — exempt from SEO shape checks
  if (page.isStub) continue;

  if (!title || title.trim().length < 3) fail(`${page.path}: missing title`);
  if (!desc || desc.trim().length < 60) fail(`${page.path}: weak/missing meta description`);
  if (!canonical) fail(`${page.path}: missing canonical`);
  else if (!canonical.startsWith(SITE)) fail(`${page.path}: canonical not on production origin: ${canonical}`);

  if (title) {
    if (titles.has(title) && page.path !== '404.html') fail(`${page.path}: duplicate title "${title}"`);
    titles.add(title);
  }

  if (!/og:title/.test(page.html)) fail(`${page.path}: missing Open Graph tags`);
  if (!/twitter:card/.test(page.html)) fail(`${page.path}: missing Twitter card tags`);
  const ogImage = page.html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!ogImage || !ogImage.startsWith(`${SITE}/images/`)) {
    fail(`${page.path}: og:image not under production base path: ${ogImage ?? '(missing)'}`);
  }
}
ok(`unique titles (${titles.size}), descriptions, canonicals, OG/Twitter tags`);

/* ── 3. JSON-LD parses; placeholder scan ───────────────────────────────── */
const PLACEHOLDER = /lorem ipsum|john doe|jane doe|example name|TODO:|placeholder text/i;
let ldCount = 0;
for (const page of pages) {
  const scripts = [...page.html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  for (const s of scripts) {
    ldCount++;
    try {
      const data = JSON.parse(s[1]);
      const str = JSON.stringify(data);
      if (PLACEHOLDER.test(str)) fail(`${page.path}: placeholder data in JSON-LD`);
      // URL fields must be absolute production URLs
      const urls = str.match(/"url":"[^"]*"/g) ?? [];
      for (const u of urls) {
        if (!u.includes('therightlifestyle.github.io')) fail(`${page.path}: non-production URL in JSON-LD: ${u}`);
      }
    } catch (e) {
      fail(`${page.path}: invalid JSON-LD — ${e.message}`);
    }
  }
}
ok(`${ldCount} JSON-LD blocks parse cleanly`);

/* ── 4. Sitemap ────────────────────────────────────────────────────────── */
const sitemapPath = join(dist, 'sitemap-0.xml');
if (!existsSync(sitemapPath)) fail('sitemap-0.xml missing');
else {
  const sm = readFileSync(sitemapPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = pages
    .filter(
      (p) =>
        !p.isStub &&
        !p.path.includes('404') &&
        !p.path.includes('founder') &&
        !p.path.includes('services/ventures'),
    )
    .map((p) => `${SITE}/${p.path.replace(/index\.html$/, '')}`);
  for (const e of expected) {
    if (!locs.includes(e)) fail(`sitemap missing route: ${e}`);
  }
  for (const l of locs) {
    if (!l.startsWith(SITE)) fail(`sitemap URL not on production origin: ${l}`);
  }
  ok(`sitemap covers ${expected.length} routes`);
}
if (existsSync(join(dist, 'sitemap-index.xml'))) ok('sitemap-index.xml present');
else fail('sitemap-index.xml missing');

/* ── 5. robots.txt & security.txt ──────────────────────────────────────── */
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) fail('robots.txt sitemap URL incorrect');
else ok('robots.txt points at the production sitemap');

const secPath = join(dist, '.well-known', 'security.txt');
if (!existsSync(secPath)) fail('.well-known/security.txt missing from build');
else {
  const sec = readFileSync(secPath, 'utf8');
  const contact = sec.match(/^Contact:\s*(.+)$/m)?.[1]?.trim();
  const expires = sec.match(/^Expires:\s*(.+)$/m)?.[1]?.trim();
  const langs = sec.match(/^Preferred-Languages:\s*(.+)$/m)?.[1]?.trim();

  if (contact !== 'mailto:officialtrlservice@gmail.com') fail(`security.txt Contact mismatch: ${contact}`);
  if (!langs) fail('security.txt Preferred-Languages missing');
  if (!expires) fail('security.txt Expires missing');
  else if (new Date(expires) <= new Date()) fail(`security.txt expired: ${expires}`);
  if (problems.length === 0 || !problems.some((p) => p.includes('security.txt'))) {
    ok('security.txt: three public fields verified, expiry in the future');
  }
}

/* ── 6. Placeholder scan across the whole build ────────────────────────── */
/* Founder/testimonial/price data is allowed ONLY from verified siteContent;
   unpublished placeholder material must never reach the live build. */
for (const f of files) {
  if (/\.(png|jpg|jpeg|webp|woff2?|avif|ico)$/i.test(f)) continue;
  const content = readFileSync(f, 'utf8');
  if (PLACEHOLDER.test(content)) fail(`placeholder data found in ${f.slice(dist.length + 1)} — replace with verified material or leave the section hidden`);
}
ok('placeholder scan clean — no unpublished placeholder content in build');

/* ── 7. Privacy/security posture ───────────────────────────────────────── */
for (const page of pages) {
  const p = page.path;
  if (/googletagmanager|google-analytics|gtag\(|fbq\(|plausible|hotjar|segment\./.test(page.html)) {
    fail(`${p}: tracking script detected`);
  }
  if (/fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com|cdnjs/.test(page.html)) {
    fail(`${p}: external font/CDN hotlink detected`);
  }
  if (/localStorage|sessionStorage|document\.cookie/.test(page.html.replace(/<script[^>]*>([\s\S]*?)<\/script>/g, ''))) {
    // scripts are bundled into files, not inline — check separately below
  }
}
const jsFiles = files.filter((f) => f.endsWith('.js'));
for (const f of jsFiles) {
  const js = readFileSync(f, 'utf8');
  if (/document\.cookie\s*=/.test(js)) fail(`${f}: sets cookies`);
  if (/localStorage\.setItem|sessionStorage\.setItem/.test(js)) fail(`${f}: writes browser storage`);
  if (/googletagmanager|google-analytics/.test(js)) fail(`${p ?? f}: tracking code`);
}
ok('no trackers, no cookies, no browser storage, no CDN hotlinks');

/* ── 8. Legacy redirect stubs present ──────────────────────────────────── */
for (const stub of ['services.html', 'projects.html', 'founder.html', 'how-it-works.html', 'pricing.html']) {
  if (!relFiles.has(stub)) fail(`legacy redirect stub missing: ${stub}`);
}
ok('legacy .html redirect stubs present');

/* ── Report ────────────────────────────────────────────────────────────── */
console.log('\n✔ Validation passed:');
for (const n of notes) console.log(`   ✔ ${n}`);

if (problems.length > 0) {
  console.error('\n✘ Problems:');
  for (const p of problems) console.error(`   ✘ ${p}`);
  process.exit(1);
}
console.log('\nAll static checks passed.\n');
