// @ts-check
import { defineConfig } from 'astro/config';

// ADR-01: статическая сборка. ADR-02: `/` — английский, `/ru/`, `/hy/`, без перенаправлений.
export default defineConfig({
  site: 'https://prologueinvites.com',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'ru', 'hy'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
