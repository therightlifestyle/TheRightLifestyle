// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * TRL — The Right Lifestyle
 * Static GitHub Pages project site.
 * Site origin: https://therightlifestyle.github.io
 * Base path:   /TheRightLifestyle
 */
export default defineConfig({
  site: 'https://therightlifestyle.github.io',
  base: '/TheRightLifestyle',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
