// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Eigene Domain: https://ai4parents.de ohne Basispfad.
  // Beim Deployment setzt .github/workflows/deploy.yml beides aus den Pages-Einstellungen,
  // sodass die Seite auch ohne verbundene Domain (github.io + /ai-for-parents) funktioniert.
  site: process.env.SITE_URL || 'https://ai4parents.de',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      // Deutsch ohne Präfix (/), Englisch unter /en/
      prefixDefaultLocale: false,
    },
  },
});
