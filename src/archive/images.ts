/** Картинки дизайна «Архив» по имени файла. */
import type { ImageMetadata } from 'astro';

const pick = (files: Record<string, { default: ImageMetadata }>) =>
  new Map(Object.entries(files).map(([path, file]) => [path.split('/').at(-1)!.replace(/\.\w+$/, ''), file.default]));

const prints = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/archive/prints/*.webp', { eager: true }));
const now = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/archive/now/*.jpg', { eager: true }));
const ink = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/archive/ink/*.png', { eager: true }));

const need = (map: Map<string, ImageMetadata>, name: string): ImageMetadata => {
  const image = map.get(name);
  if (!image) throw new Error(`Нет картинки ${name}`);
  return image;
};

/** Выгоревший отпечаток и та же картинка в полном цвете (появляется по наведению). */
export const print = (name: string) => ({ faded: need(prints, name), now: need(now, name) });
/** Восемь букв PROLOGUE старой лентой, чёрной и красной. */
const row = (ribbon: string) => Array.from({ length: 8 }, (_, i) => need(ink, `${ribbon}${i}`));
export const letters = { black: row('d'), red: row('e') };
