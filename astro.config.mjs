import { defineConfig } from 'astro/config';

// SITE_URL is set at deploy time once the domain is known; canonical and
// Open Graph URLs are emitted only when it exists.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
  // No inline <style> blocks, so the CSP can forbid inline styles.
  build: { inlineStylesheets: 'never' },
  i18n: {
    defaultLocale: 'he',
    locales: ['he', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
