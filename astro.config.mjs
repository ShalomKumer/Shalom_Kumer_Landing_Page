import { defineConfig } from 'astro/config';

// The production domain is the default, so canonical, hreflang and Open Graph URLs
// are always absolute. Set SITE_URL to override it (for example for a staging domain).
export default defineConfig({
  site: process.env.SITE_URL || 'https://shalom-kumer-landing-page.com',
  trailingSlash: 'always',
  // No inline <style> blocks, so the CSP can forbid inline styles.
  build: { inlineStylesheets: 'never' },
  i18n: {
    defaultLocale: 'he',
    locales: ['he', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
