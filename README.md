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

Армянские страницы, пока их не проверил носитель языка, в `pnpm build` не попадают
и в переключателе языков не видны. Посмотреть их можно в `pnpm dev` (адреса с `/hy/`)
или собрать черновую версию `pnpm build:drafts` — её не выкладывать.
После проверки поставить `armenianChecked = true` в `src/site.ts`.

## Где что лежит

- Тексты — `src/content/<en|ru|hy>/`, по файлу на страницу; общие подписи — `common.ts`.
  Если на каком-то языке чего-то не хватает, сборка не пройдёт.
- Адреса страниц и языки — `src/i18n.ts`; шаблоны страниц — `src/components/pages/`.
- Проекты (видео, цвета, палитра) — `src/projects.ts`; снимки экранов —
  `src/assets/screens/<имя>-1..6.jpg`.
- Ссылки на Instagram, WhatsApp, Telegram — `src/site.ts`. Пустая ссылка — кнопки нет.
- Картинки — `src/assets/`, при сборке превращаются в WebP.
- Видео — `public/video/`, по 15 секунд без звука из записей в `media-src/` (вне git).
- Для поиска — `src/seo.ts` (разметка), `src/pages/sitemap.xml.ts` (карта сайта),
  `public/robots.txt`, картинки для ссылок `public/og/` (1200×630).
- Таблица для носителя армянского: `pnpm review:hy` → `review/armenian-texts.csv`.
- Копия одобренных макетов — `design/`.
