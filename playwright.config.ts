import { defineConfig, devices } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const marker = join(root, '.bundled-chromium.json');

/** Local fallback: npm-bundled Chromium (CI uses Playwright's own browser). */
const bundled = existsSync(marker) ? JSON.parse(readFileSync(marker, 'utf8')) : null;
if (bundled) {
  process.env.LD_LIBRARY_PATH = [bundled.libDir, process.env.LD_LIBRARY_PATH]
    .filter(Boolean)
    .join(':');
}

const PORT = 4321;

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  // One retry everywhere: the npm-bundled headless shell occasionally fails
  // a context setup under parallel load (protocol race, not an assertion).
  retries: 1,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: bundled
      ? { executablePath: bundled.path, args: bundled.args }
      : {},
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT}`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
