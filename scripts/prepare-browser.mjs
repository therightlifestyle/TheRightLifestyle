/**
 * Ensures a Chromium is available for Playwright.
 * 1. If Playwright's own browser is installed (e.g. in CI), do nothing.
 * 2. Otherwise extract the npm-bundled Chromium (@sparticuz/chromium) and
 *    its shared libraries, then write .bundled-chromium.json for the config.
 * Run automatically by `npm test`.
 */
import { existsSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const marker = join(root, '.bundled-chromium.json');

// Clean any stale marker from a previous environment
if (existsSync(marker)) {
  const prev = JSON.parse(await import('node:fs').then((fs) => fs.readFileSync(marker, 'utf8')));
  if (!prev.path || !existsSync(prev.path)) rmSync(marker, { force: true });
}

// 1. Playwright's own browser?
const { chromium } = await import('playwright-core');
try {
  const own = chromium.executablePath();
  if (own && existsSync(own)) {
    console.log('[prepare-browser] Using Playwright-managed Chromium.');
    process.exit(0);
  }
} catch {
  /* fall through to bundled chromium */
}

// 2. Bundled Chromium from the npm registry
if (existsSync(marker)) {
  console.log('[prepare-browser] Bundled Chromium already prepared.');
  process.exit(0);
}

console.log('[prepare-browser] Preparing bundled Chromium from @sparticuz/chromium …');
const sparticuz = (await import('@sparticuz/chromium')).default;
const { inflate } = await import('@sparticuz/chromium');
const binDir = join(root, 'node_modules', '@sparticuz', 'chromium', 'bin');

// Extract the Amazon Linux shared libraries (needed on non-AL hosts)
const alLib = '/tmp/al2023/lib';
if (!existsSync(alLib)) {
  await inflate(join(binDir, 'al2023.tar.br'));
}

const execPath = await sparticuz.executablePath();
if (!existsSync(execPath)) throw new Error('Bundled Chromium extraction failed');

writeFileSync(
  marker,
  JSON.stringify(
    { path: execPath, libDir: existsSync(alLib) ? alLib : undefined, args: sparticuz.args },
    null,
    2,
  ),
  'utf8',
);
console.log(`[prepare-browser] Ready at ${execPath} (libDir: ${existsSync(alLib) ? alLib : 'default'})`);
