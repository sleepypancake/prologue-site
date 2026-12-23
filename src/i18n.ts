import { armenianChecked } from './site';

export const langs = ['en', 'ru', 'hy'] as const;
export type Lang = (typeof langs)[number];

/** Адрес страницы без языка. Одинаковый на всех языках (ADR-02). */
export const slugs = {
  home: '',
  prices: 'prices',
  'ready-to-wear': 'ready-to-wear',
  'wedding-website': 'wedding-website',
  'armenian-wedding': 'armenian-wedding',
  'for-planners': 'for-planners',
  'prologue-studio': 'prologue-studio',
  privacy: 'privacy',
  consent: 'consent',
  terms: 'terms',
  work: 'work',
  'tsaghkadzor-winter': 'work/tsaghkadzor-winter',
  'garden-collection': 'work/garden-collection',
  'garden-mist': 'work/garden-mist',
  'garden-night': 'work/garden-night',
  'lake-sevan': 'work/lake-sevan',
  'normandy-garden': 'work/normandy-garden',
  'normandy-gallery': 'work/normandy-gallery',
} as const;
export type PageId = keyof typeof slugs;
export const pageIds = Object.keys(slugs) as PageId[];

/**
 * Непроверенный армянский не публикуется (ADR-02): в обычную сборку он не попадает.
 * Его видно в `pnpm dev` и в `pnpm build:drafts`.
 */
export const builtLangs: readonly Lang[] =
  armenianChecked || import.meta.env.DEV || import.meta.env['PUBLIC_DRAFTS'] ? langs : ['en', 'ru'];

/** Параметр маршрута: без начального и конечного слэша. */
export const routePath = (lang: Lang, page: PageId): string =>
  [lang === 'en' ? '' : lang, slugs[page]].filter(Boolean).join('/');

export const href = (lang: Lang, page: PageId): string => {
  const path = routePath(lang, page);
  return path ? `/${path}/` : '/';
};
