# prologue-site

Маркетинговый сайт Prologue Invites — [prologueinvites.com](https://prologueinvites.com).

Статический сайт на трёх языках (en, ru, hy). Платформа приглашений и сайты пар сюда не
входят: они живут в отдельном репозитории.

План и решения: `docs/plans/marketing-site/`. Правила для агентов: `AGENTS.md`.

## Запуск

Нужны Node.js 24 и pnpm 10.

```bash
pnpm install
```

```bash
pnpm dev
```

`pnpm check` — проверка типов, `pnpm build` — проверка и сборка в `dist/`,
`pnpm preview` — посмотреть собранное.

## Где что лежит

- Тексты главной — `src/content/en/home.ts` (по файлу на язык и страницу).
- Ссылки на Instagram, WhatsApp, Telegram — `src/site.ts`. Пустая ссылка — кнопки нет.
- Картинки — `src/assets/`, при сборке превращаются в WebP.
- Видео — `public/video/`, по 15 секунд без звука из записей в `media-src/` (вне git).
- Копия одобренных макетов — `design/`.
