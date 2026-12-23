// @ts-check
import { defineConfig } from 'astro/config';
import { readLetter } from './letters/letters.ts';

/**
 * `pnpm dev`: письма с формы проверяются, как в настоящем сервисе, но никуда не уходят.
 * @type {import('astro').AstroIntegration}
 */
const localLetters = {
  name: 'local-letters',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use('/__letters', async (request, response) => {
        let text = '';
        for await (const part of request) text += part;
        const letter = readLetter(new URLSearchParams(text));
        response.statusCode = letter.ok ? 200 : letter.status;
        response.end();
      });
    },
  },
};

// ADR-01: статическая сборка. ADR-02: `/` — английский, `/ru/`, `/hy/`, без перенаправлений.
export default defineConfig({
  site: 'https://prologueinvites.com',
  trailingSlash: 'always',
  integrations: [localLetters],
  i18n: {
    locales: ['en', 'ru', 'hy'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
