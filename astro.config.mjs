// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH || '/';
const withBase = (path) => `${base.replace(/\/$/, '')}${path}`;

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Eigene Domain: https://ai4parents.de ohne Basispfad.
  // Beim Deployment setzt .github/workflows/deploy.yml beides aus den Pages-Einstellungen,
  // sodass die Seite auch ohne verbundene Domain (github.io + /ai-for-parents) funktioniert.
  site: process.env.SITE_URL || 'https://ai4parents.de',
  base,
  trailingSlash: 'always',
  output: 'static',
  // Die Keynotes-Seite gibt es nicht mehr; alte Links führen zu „Für Schulen“.
  redirects: {
    '/keynotes/': withBase('/fuer-schulen/'),
    '/en/keynotes/': withBase('/en/for-schools/'),
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE', en: 'en-US' } },
      // Fehlerseite gehört nicht in die Sitemap
      filter: (page) => !page.includes('/404'),
    }),
  ],
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      // Deutsch ohne Präfix (/), Englisch unter /en/
      prefixDefaultLocale: false,
    },
  },
});
