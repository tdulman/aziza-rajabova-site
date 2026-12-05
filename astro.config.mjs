import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://azizarajabova.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },

  i18n: {
    locales: ['en', 'ru', 'uz'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru', uz: 'uz-Latn' } } })],
});