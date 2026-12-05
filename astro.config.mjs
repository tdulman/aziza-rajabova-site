import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://azizarajabova.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  i18n: {
    locales: ['en', 'ru', 'uz'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
