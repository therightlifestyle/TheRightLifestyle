/**
 * Generates static meta-refresh stubs for every legacy .html URL, so
 * inbound links from the previous site keep working after the rebuild.
 * Run: node scripts/make-legacy-redirects.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const BASE = '/TheRightLifestyle';

const map = {
  'about.html': '/about/',
  'contact.html': '/contact/',
  'faq.html': '/faq/',
  'founder.html': '/about/',
  'how-it-works.html': '/process/',
  'pricing.html': '/pricing/',
  'privacy.html': '/privacy/',
  'projects.html': '/work/',
  'services.html': '/services/',
  'services-business.html': '/services/business/',
  'services-creative.html': '/services/creative/',
  'services-technology.html': '/services/technology/',
  'services-ventures.html': '/services/ventures/',
  'terms.html': '/terms/',
  'who-we-help.html': '/who-we-help/',
};

const page = (target) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<link rel="canonical" href="https://therightlifestyle.github.io${BASE}${target}">
<meta http-equiv="refresh" content="0; url=${BASE}${target}">
<title>Redirecting…</title>
<script>location.replace(${JSON.stringify(`${BASE}${target}`)} + location.search + location.hash);</script>
</head>
<body style="margin:0;background:#101820;color:#F2F0E9;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh">
<p>This page has moved. <a href="${BASE}${target}" style="color:#C7F36B">Continue to the new page →</a></p>
</body>
</html>
`;

mkdirSync(pub, { recursive: true });
for (const [file, target] of Object.entries(map)) {
  writeFileSync(join(pub, file), page(target), 'utf8');
}
console.log(`Wrote ${Object.keys(map).length} legacy redirect stubs to public/`);
