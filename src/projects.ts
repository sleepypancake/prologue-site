/**
 * Всё о проекте, что не зависит от текста. Новый проект — запись здесь, обложки в
 * `src/assets/covers/`, кадры `src/assets/screens/<имя>-1..6.jpg`, видео в
 * `public/video/` и по файлу текста на язык. Порядок записей — порядок на сайте.
 */
import type { ImageMetadata } from 'astro';
import duskEn from './assets/covers/dusk-en.jpg';
import duskGallery from './assets/covers/dusk-gallery.jpg';
import duskHy from './assets/covers/dusk-hy.jpg';
import duskRu from './assets/covers/dusk-ru.jpg';
import gallery from './assets/covers/gallery.jpg';
import garden from './assets/covers/garden.jpg';
import mountainEn from './assets/covers/mountain-en.jpg';
import mountainHy from './assets/covers/mountain-hy.jpg';
import mountainRu from './assets/covers/mountain-ru.jpg';
import mistEn from './assets/covers/mist-en.jpg';
import mistGalleryEn from './assets/covers/mist-gallery-en.png';
import mistGalleryHy from './assets/covers/mist-gallery-hy.png';
import mistGalleryRu from './assets/covers/mist-gallery-ru.png';
import mistHy from './assets/covers/mist-hy.jpg';
import mistRu from './assets/covers/mist-ru.jpg';
import nightEn from './assets/covers/night-en.jpg';
import nightHy from './assets/covers/night-hy.jpg';
import nightRu from './assets/covers/night-ru.jpg';
import sevan from './assets/covers/sevan.jpg';
import duskWideEn from './assets/wide/dusk-en.jpg';
import duskWideHy from './assets/wide/dusk-hy.jpg';
import duskWideRu from './assets/wide/dusk-ru.jpg';
import mistWideEn from './assets/wide/mist-en.jpg';
import mistWideHy from './assets/wide/mist-hy.jpg';
import mistWideRu from './assets/wide/mist-ru.jpg';
import wideEn from './assets/wide/mountain-en.jpg';
import wideHy from './assets/wide/mountain-hy.jpg';
import wideRu from './assets/wide/mountain-ru.jpg';
import nightWideEn from './assets/wide/night-en.jpg';
import nightWideHy from './assets/wide/night-hy.jpg';
import nightWideRu from './assets/wide/night-ru.jpg';
import type { Lang } from './i18n';

/** Одинаково на всех языках. */
const all = <T>(value: T): Record<Lang, T> => ({ en: value, ru: value, hy: value });

/** Широкая запись «с компьютера». Без видео показывается картинка. */
export interface Wide {
  poster: ImageMetadata;
  video: string | null;
}

export interface Project {
  /** Короткое имя: названия в `common.names`, картинка для ссылок `public/og/<key>-2.jpg`. */
  key: 'sevan' | 'garden' | 'gallery' | 'mountain' | 'dusk' | 'mist' | 'night';
  /** Имена файлов в `public/video/` и начало имён кадров. */
  video: Record<Lang, string>;
  screens: Record<Lang, string>;
  cover: Record<Lang, ImageMetadata>;
  wide?: Record<Lang, Wide>;
  /** Тёмные разделы страницы: фон, текст, цвет подписей. Без них — зимние. */
  dark?: { bg: string; text: string; accent: string };
  /** Настроение коллекции: страница показывается внутри неё, а не отдельным выпуском. */
  moodOf?: 'garden-collection';
  /** Гостевая галерея: запись (одна на все языки) или картинка на каждый язык. */
  photos?: { video: string; poster: ImageMetadata } | { image: Record<Lang, ImageMetadata> };
  seconds: number;
  kind: 'demo' | 'concept';
  tint: string;
  palette: [string, string, string, string];
}

export const projects = {
  'garden-collection': {
    key: 'dusk',
    video: { en: 'garden-dusk-en', ru: 'garden-dusk-ru', hy: 'garden-dusk-hy' },
    screens: { en: 'dusk-en', ru: 'dusk-ru', hy: 'dusk-hy' },
    cover: { en: duskEn, ru: duskRu, hy: duskHy },
    wide: {
      en: { poster: duskWideEn, video: 'garden-dusk-wide-en' },
      ru: { poster: duskWideRu, video: 'garden-dusk-wide-ru' },
      hy: { poster: duskWideHy, video: 'garden-dusk-wide-hy' },
    },
    // Запись галереи пока на английском: русской и армянской нет.
    photos: { video: 'garden-dusk-gallery', poster: duskGallery },
    dark: { bg: '#301921', text: '#f3e7e5', accent: '#d8a7b8' },
    seconds: 26,
    kind: 'concept',
    tint: '#e3d3d6',
    palette: ['#301921', '#916574', '#5a6030', '#d3c3a9'],
  },
  'garden-mist': {
    key: 'mist',
    video: { en: 'garden-mist-en', ru: 'garden-mist-ru', hy: 'garden-mist-hy' },
    screens: { en: 'mist-en', ru: 'mist-ru', hy: 'mist-hy' },
    cover: { en: mistEn, ru: mistRu, hy: mistHy },
    wide: {
      en: { poster: mistWideEn, video: 'garden-mist-wide-en' },
      ru: { poster: mistWideRu, video: 'garden-mist-wide-ru' },
      hy: { poster: mistWideHy, video: 'garden-mist-wide-hy' },
    },
    photos: { image: { en: mistGalleryEn, ru: mistGalleryRu, hy: mistGalleryHy } },
    dark: { bg: '#2f4a3a', text: '#eef4ee', accent: '#bcd9bf' },
    moodOf: 'garden-collection',
    seconds: 26,
    kind: 'concept',
    tint: '#dbe6dc',
    palette: ['#d1ddd3', '#4f6148', '#a1735b', '#d99ab4'],
  },
  'garden-night': {
    key: 'night',
    video: { en: 'garden-night-en', ru: 'garden-night-ru', hy: 'garden-night-hy' },
    screens: { en: 'night-en', ru: 'night-ru', hy: 'night-hy' },
    cover: { en: nightEn, ru: nightRu, hy: nightHy },
    wide: {
      en: { poster: nightWideEn, video: 'garden-night-wide-en' },
      ru: { poster: nightWideRu, video: 'garden-night-wide-ru' },
      hy: { poster: nightWideHy, video: 'garden-night-wide-hy' },
    },
    dark: { bg: '#14221a', text: '#e9efe7', accent: '#a9c7a9' },
    moodOf: 'garden-collection',
    seconds: 26,
    kind: 'concept',
    tint: '#ccd6cc',
    palette: ['#1c2a1d', '#799677', '#8a1f3a', '#d8cdb0'],
  },
  'tsaghkadzor-winter': {
    key: 'mountain',
    video: { en: 'mountain-en', ru: 'mountain-ru', hy: 'mountain-hy' },
    screens: { en: 'mountain-en', ru: 'mountain-ru', hy: 'mountain-hy' },
    cover: { en: mountainEn, ru: mountainRu, hy: mountainHy },
    wide: {
      en: { poster: wideEn, video: 'mountain-wide-en' },
      // Полной русской записи с компьютера нет: пока картинка.
      ru: { poster: wideRu, video: null },
      hy: { poster: wideHy, video: 'mountain-wide-hy' },
    },
    dark: { bg: '#1c2e47', text: '#eaf2f8', accent: '#b6d6ea' },
    seconds: 22,
    kind: 'concept',
    tint: '#dbe6ee',
    palette: ['#cdd3d8', '#b6d6ea', '#5f7f9f', '#243b54'],
  },
  'normandy-garden': {
    key: 'garden',
    video: all('garden'),
    screens: all('garden'),
    cover: all(garden),
    seconds: 15,
    kind: 'concept',
    tint: '#d9ddd0',
    palette: ['#3c4830', '#7f8676', '#9d7f49', '#f9f2e2'],
  },
  'normandy-gallery': {
    key: 'gallery',
    video: all('gallery'),
    screens: all('gallery'),
    cover: all(gallery),
    seconds: 15,
    kind: 'concept',
    tint: '#e6dac8',
    palette: ['#9d7f49', '#3c4830', '#421e22', '#f9f2e2'],
  },
  'lake-sevan': {
    key: 'sevan',
    video: all('sevan'),
    screens: all('sevan'),
    cover: all(sevan),
    seconds: 15,
    kind: 'demo',
    tint: '#c9d6e2',
    palette: ['#6e8fc0', '#e8cf6a', '#7f8b66', '#f5f2ea'],
  },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;
export const projectIds = Object.keys(projects) as ProjectId[];
export const project = (id: ProjectId): Project => projects[id];
/** Выпуски без настроений коллекции: обложка, «Работы», список на странице услуг. */
export const listedIds = projectIds.filter((id) => !project(id).moodOf);
/** Garden показывается по-своему: `GardenPage.astro`. */
export const gardenIds = ['garden-collection', 'garden-mist', 'garden-night'] as const satisfies readonly ProjectId[];
export type GardenId = (typeof gardenIds)[number];
export const isGarden = (page: string): page is GardenId => gardenIds.some((id) => id === page);
/** Истории: отдельные выпуски вне коллекции Garden, страница `StoryPage.astro`. */
export type StoryId = Exclude<ProjectId, GardenId>;
export const isProject = (page: string): page is ProjectId => page in projects;
