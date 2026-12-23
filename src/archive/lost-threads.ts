/** Красная нить страницы 404: запуталась клубком и уходит дальше. */
import { threads, type Point } from './geometry';

const tangle = (x: number, y: number, size: number): Point[] =>
  Array.from({ length: 22 }, (_, i) => {
    const angle = i * 2.35, reach = size * (0.35 + (0.65 * ((i * 7) % 11)) / 11);
    return [x + Math.cos(angle) * reach * 1.35, y + Math.sin(angle) * reach * 0.8];
  });

export const desktop = threads(
  { top: { height: 560, dots: [[120, 250]], points: [[120, 250], [260, 230], [420, 280], ...tangle(690, 330, 120), [980, 300], [1100, 380], [1080, 470], [1000, 560]] } },
  161,
);
export const phone = threads(
  { top: { height: 470, dots: [[40, 190]], points: [[40, 190], [110, 170], ...tangle(195, 300, 74), [330, 300], [350, 390], [300, 470]] } },
  162,
);
