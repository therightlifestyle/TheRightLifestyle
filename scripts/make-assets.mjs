/**
 * Asset pipeline: optimises generated artwork into responsive WebP + JPEG,
 * rasterises the logo into favicon/app/social icons, and composes the
 * 1200×630 Open Graph image from the real brand letterforms and typefaces.
 *
 * Run: node scripts/make-assets.mjs   (requires assets-src/*.jpg sources)
 */
import { readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'assets-src');
const outDir = join(root, 'public', 'images');
mkdirSync(outDir, { recursive: true });

/* ── 1. Responsive artwork ────────────────────────────────────────────── */

if (existsSync(srcDir)) {
  const files = readdirSync(srcDir).filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const file of files) {
    const name = basename(file).replace(/\.(jpe?g|png)$/i, '');
    const input = join(srcDir, file);

    await sharp(input)
      .resize(1600, 1000, { fit: 'cover', position: 'centre' })
      .webp({ quality: 82, effort: 4 })
      .toFile(join(outDir, `${name}-1600.webp`));

    await sharp(input)
      .resize(800, 500, { fit: 'cover', position: 'centre' })
      .webp({ quality: 80, effort: 4 })
      .toFile(join(outDir, `${name}-800.webp`));

    await sharp(input)
      .resize(1600, 1000, { fit: 'cover', position: 'centre' })
      .avif({ quality: 55, effort: 4 })
      .toFile(join(outDir, `${name}-1600.avif`));

    await sharp(input)
      .resize(800, 500, { fit: 'cover', position: 'centre' })
      .avif({ quality: 58, effort: 4 })
      .toFile(join(outDir, `${name}-800.avif`));

    await sharp(input)
      .resize(1600, 1000, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(join(outDir, `${name}-1600.jpg`));

    console.log(`artwork: ${name}`);
  }
} else {
  console.log('assets-src/ not found — skipping artwork optimisation');
}

/* ── 2. Icons ─────────────────────────────────────────────────────────── */

const favicon = join(root, 'public', 'favicon.svg');
if (existsSync(favicon)) {
  await sharp(favicon, { density: 768 })
    .resize(192, 192)
    .png({ compressionLevel: 9 })
    .toFile(join(outDir, 'icon-192.png'));
  await sharp(favicon, { density: 1536 })
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(join(outDir, 'icon-512.png'));

  // Full-bleed square avatar for social profiles
  const avatar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
    <rect width="512" height="512" fill="#101820"/>
    <g transform="translate(64 176) scale(1.5)" fill="#F2F0E9">
      <path d="M0 0 H88 V20 H54 V100 H34 V20 H0 Z"/>
      <g transform="translate(104 0)"><path fill-rule="evenodd" d="M0 0 H48 C62 0 70 9 70 26 C70 42 62 52 48 52 L76 100 H54 L30 55 H20 V100 H0 Z M20 17 H46 C54 17 58 21 58 29 C58 37 54 41 46 41 H20 Z"/></g>
      <g transform="translate(196 0)"><path d="M0 0 H20 V78 H68 V100 H0 Z"/></g>
    </g>
    <rect x="156" y="372" width="200" height="22" rx="11" fill="#315CFF"/>
  </svg>`;
  await sharp(Buffer.from(avatar))
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(join(outDir, 'avatar-512.png'));
  console.log('icons: icon-192, icon-512, avatar-512');
}

/* ── 3. Open Graph image — 1200×630 ───────────────────────────────────── */

const T = 'M0 0 H88 V20 H54 V100 H34 V20 H0 Z';
const R =
  'M0 0 H48 C62 0 70 9 70 26 C70 42 62 52 48 52 L76 100 H54 L30 55 H20 V100 H0 Z M20 17 H46 C54 17 58 21 58 29 C58 37 54 41 46 41 H20 Z';
const L = 'M0 0 H20 V78 H68 V100 H0 Z';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0 H0 V60" fill="none" stroke="rgba(242,240,233,0.05)" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#315CFF" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#315CFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fade" cx="0.62" cy="0.5" r="0.75">
      <stop offset="0" stop-color="black"/>
      <stop offset="1" stop-color="black" stop-opacity="0"/>
    </radialGradient>
    <mask id="gridmask"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>

  <rect width="1200" height="630" fill="#101820"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#gridmask)"/>
  <circle cx="920" cy="300" r="330" fill="url(#glow)"/>

  <!-- wordmark -->
  <g transform="translate(90 150) scale(1.2)" fill="#F2F0E9">
    <path d="${T}"/>
    <g transform="translate(104 0)"><path fill-rule="evenodd" d="${R}"/></g>
    <g transform="translate(196 0)"><path d="${L}"/></g>
    <g transform="translate(276 4)" opacity="0.9">
      <circle cx="11" cy="11" r="10" fill="none" stroke="#F2F0E9" stroke-width="2"/>
      <path d="M7.2 5.4 H12 C14 5.4 15.2 6.6 15.2 8.3 C15.2 9.7 14.4 10.6 13.2 10.9 L15.4 16.4 H12.9 L10.9 11.3 H9.6 V16.4 H7.2 Z M9.6 7.5 V9.4 H11.7 C12.5 9.4 12.9 9 12.9 8.4 C12.9 7.9 12.5 7.5 11.7 7.5 Z" fill="#F2F0E9"/>
    </g>
  </g>

  <text x="96" y="330" font-family="Archivo Variable" font-size="27" font-weight="600" letter-spacing="9" fill="#A7B0B8">THE RIGHT LIFESTYLE</text>

  <text x="92" y="440" font-family="Archivo Variable" font-size="58" font-weight="800" letter-spacing="-1" fill="#F2F0E9">Ideas deserve</text>
  <text x="92" y="516" font-family="Instrument Serif" font-size="66" font-style="italic" fill="#F2F0E9">execution<tspan fill="#315CFF">.</tspan></text>

  <!-- convergence motif -->
  <g transform="translate(920 300)">
    <circle r="176" fill="none" stroke="rgba(242,240,233,0.12)"/>
    <circle r="126" fill="none" stroke="rgba(242,240,233,0.08)" stroke-dasharray="3 7"/>
    <path d="M-118 -96 L-70 -62" stroke="#315CFF" stroke-width="2"/>
    <path d="M118 -96 L70 -62" stroke="#5F82FF" stroke-width="2"/>
    <path d="M-118 96 L-70 62" stroke="#315CFF" stroke-width="2"/>
    <path d="M118 96 L70 62" stroke="#5F82FF" stroke-width="2"/>
    <g transform="translate(-140 -120)">
      <path d="M0 0 H96 L106 10 V44 L96 54 H0 L-10 44 V10 Z" fill="rgba(22,34,44,0.8)" stroke="rgba(242,240,233,0.3)"/>
      <circle cx="88" cy="12" r="5" fill="#315CFF"/>
    </g>
    <g transform="translate(44 -120)">
      <path d="M0 0 H96 L106 10 V44 L96 54 H0 L-10 44 V10 Z" fill="rgba(22,34,44,0.8)" stroke="rgba(242,240,233,0.3)"/>
      <circle cx="8" cy="12" r="5" fill="#C7F36B"/>
    </g>
    <g transform="translate(-140 66)">
      <path d="M0 0 H96 L106 10 V44 L96 54 H0 L-10 44 V10 Z" fill="rgba(22,34,44,0.8)" stroke="rgba(242,240,233,0.3)"/>
      <circle cx="88" cy="12" r="5" fill="#315CFF"/>
    </g>
    <g transform="translate(44 66)">
      <path d="M0 0 H96 L106 10 V44 L96 54 H0 L-10 44 V10 Z" fill="rgba(22,34,44,0.8)" stroke="rgba(242,240,233,0.3)"/>
      <circle cx="8" cy="12" r="5" fill="#E66F48"/>
    </g>
    <rect x="-56" y="-56" width="112" height="112" rx="20" fill="#101820" stroke="#F2F0E9" stroke-width="2"/>
    <rect x="-45" y="-45" width="90" height="90" rx="14" fill="none" stroke="#315CFF"/>
    <text y="14" text-anchor="middle" font-family="Archivo Variable" font-size="38" font-weight="800" fill="#F2F0E9">TRL</text>
    <rect x="-26" y="30" width="52" height="5" rx="2.5" fill="#315CFF"/>
  </g>

  <text x="1104" y="596" text-anchor="end" font-family="Archivo Variable" font-size="22" font-weight="500" fill="#A7B0B8">therightlifestyle.github.io/TheRightLifestyle</text>
</svg>`;

await sharp(Buffer.from(og))
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(join(outDir, 'og-image.png'));
console.log('og: og-image.png (1200×630)');
