// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH worden door de GitHub Pages-workflow gezet (subpad /millys-website/).
// Zonder variabelen (lokaal, Netlify) draait de site op de root.
// Vervang de fallback-URL door het definitieve domein zodra bevestigd.
export default defineConfig({
  site: process.env.SITE_URL || 'https://millys-sneek.netlify.app',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  compressHTML: true,
  devToolbar: { enabled: false },
});
