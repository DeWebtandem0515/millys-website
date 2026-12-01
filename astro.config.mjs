// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NB: `site` is een tijdelijke Netlify-URL. Vervang door het definitieve domein zodra bevestigd.
export default defineConfig({
  site: 'https://millys-sneek.netlify.app',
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
