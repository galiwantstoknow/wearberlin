// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://wearberlin.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: page => !/\/(404|cookies)\//.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } }
    })
  ]
});
