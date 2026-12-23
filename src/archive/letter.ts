/** Письмо-форма на страницах: сколько места занимает и как к ней приходит красная нить. */
import type { LetterKind } from '../components/archive/LetterForm.astro';
import type { Lang } from '../i18n';
import type { Segment } from './geometry';

/** Высота формы: [компьютер, телефон]. Сверяет `scripts/check-layout.js`. */
export const letterHeight: Record<LetterKind, Record<Lang, readonly [number, number]>> = {
  folder: { en: [682, 910], ru: [702, 948], hy: [712, 978] },
  last: { en: [716, 920], ru: [736, 1002], hy: [746, 1002] },
  order: { en: [704, 980], ru: [694, 1018], hy: [702, 994] },
  partner: { en: [640, 872], ru: [662, 892], hy: [650, 930] },
  price: { en: [826, 1050], ru: [846, 1120], hy: [838, 1108] },
};

/** Последний отрезок: нить обходит слова слева и завязывается бантом. На телефоне бант сразу под стыком. */
export const letterThread = (from: number, mfrom: number) =>
  ({
    d: { height: 1000, bow: { x: 330, y: 684, size: 1 }, points: [[from, 0], [104, 84], [66, 260], [80, 480], [130, 620]] },
    m: { height: 900, bow: { x: 150, y: 86, size: 0.8 }, points: [[mfrom, 0], [26, 44], [20, 112]] },
  }) satisfies Record<string, Segment>;
