// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
// SITE_URL / BASE_PATH are set by the GitHub Pages workflow; with the custom
// domain connected they are https://wearberlin.com and '/'.
export default defineConfig({
  site: process.env.SITE_URL || 'https://wearberlin.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: page => !/\/(404|cookies)\//.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } }
    })
  ]
});
