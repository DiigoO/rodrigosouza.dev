// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://DiigoO.github.io',
  base: '/rodrigosouza.dev',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
