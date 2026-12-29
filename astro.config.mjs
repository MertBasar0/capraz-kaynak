import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const UNLISTED_PATHS = ['/dosyalar/rodos-1522/', '/malazgirt-proje-vizyon/', '/malazgirt-taslak/'];

export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://caprazkaynak.basarlabs.com.tr',
  base: process.env.ASTRO_BASE || '/',
  output: 'static',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !UNLISTED_PATHS.some((unlisted) => page.includes(unlisted)),
    }),
  ],
  devToolbar: {
    enabled: false,
  },
  vite: {
    optimizeDeps: {
      include: ['maplibre-gl', 'scrollama'],
    },
  },
});
