/** Письмо-форма на страницах: сколько места занимает и как к ней приходит красная нить. */
import type { LetterKind } from '../components/archive/LetterForm.astro';
import type { Lang } from '../i18n';
import type { Segment } from './geometry';

/** Высота формы: [компьютер, телефон]. Сверяет `scripts/check-layout.js`. */
export const letterHeight: Record<LetterKind, Record<Lang, readonly [number, number]>> = {
  folder: { en: [664, 892], ru: [684, 892], hy: [698, 948] },
  last: { en: [698, 902], ru: [698, 964], hy: [712, 990] },
  order: { en: [684, 962], ru: [676, 962], hy: [688, 964] },
  partner: { en: [620, 852], ru: [620, 852], hy: [614, 896] },
  price: { en: [826, 1050], ru: [846, 1050], hy: [834, 1106] },
};

/** Последний отрезок: нить обходит слова слева и завязывается бантом. На телефоне бант сразу под стыком. */
export const letterThread = (from: number, mfrom: number) =>
  ({
    d: { height: 1000, bow: { x: 330, y: 684, size: 1 }, points: [[from, 0], [104, 84], [66, 260], [80, 480], [130, 620]] },
    m: { height: 900, bow: { x: 150, y: 86, size: 0.8 }, points: [[mfrom, 0], [26, 44], [20, 112]] },
  }) satisfies Record<string, Segment>;
