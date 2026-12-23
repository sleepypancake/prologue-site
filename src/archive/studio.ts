/** Снимки и записи Prologue Studio: на каждом языке свои, для компьютера и для телефона. */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/archive/studio/*.webp', { eager: true });

type Shot = 'over' | 'link' | 'replies' | 'menu' | 'guest' | 'form' | 'poster';
type PhoneShot = Shot | 'count';

export const studioShot = (name: Shot | `${PhoneShot}-phone`, lang: Lang): ImageMetadata => files[`../assets/archive/studio/${name}-${lang}.webp`]!.default;

/** Секунда, с которой начинается каждая глава, и длина записи. */
export const films: Record<Lang, Record<'d' | 'm', { video: string; seconds: number; chapters: readonly number[] }>> = {
  en: {
    d: { video: 'studio-en', seconds: 58, chapters: [4, 11, 16, 24, 42, 52] },
    m: { video: 'studio-phone-en', seconds: 60, chapters: [4, 11, 19, 27, 45, 54] },
  },
  ru: {
    d: { video: 'studio-ru', seconds: 52, chapters: [3, 11, 16, 23, 37, 47] },
    m: { video: 'studio-phone-ru', seconds: 54, chapters: [4, 11, 18, 26, 40, 50] },
  },
  hy: {
    d: { video: 'studio-hy', seconds: 57, chapters: [4, 11, 18, 26, 41, 52] },
    m: { video: 'studio-phone-hy', seconds: 63, chapters: [4, 11, 20, 27, 47, 57] },
  },
};
