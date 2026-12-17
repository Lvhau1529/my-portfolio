// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL to your real domain when deploying (used for canonical, hreflang, sitemap, OG).
const site = process.env.SITE_URL || 'https://hau-le.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['vi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // English moved to the root; keep old /en links working
  redirects: { '/en': '/', '/en/cv': '/cv' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { vi: 'vi-VN', en: 'en-US' } },
      filter: (page) => !page.includes('/og') && !page.includes('/latex'),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
