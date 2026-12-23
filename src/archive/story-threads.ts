/** Красная нить страниц историй. Высоты блоков у каждой истории свои: рассказы разной длины. */
import type { StoryId } from '../projects';
import { threads } from './geometry';

interface Heights { folder: number; story: number; palette: number; guests: number; suits: number }

const heights: Record<StoryId, { d: Heights; m: Heights }> = {
  'tsaghkadzor-winter': { d: { folder: 840, story: 700, palette: 560, guests: 720, suits: 860 }, m: { folder: 1190, story: 1010, palette: 730, guests: 680, suits: 1210 } },
  'lake-sevan': { d: { folder: 840, story: 700, palette: 440, guests: 720, suits: 860 }, m: { folder: 1250, story: 1010, palette: 520, guests: 680, suits: 1210 } },
  'normandy-garden': { d: { folder: 840, story: 780, palette: 440, guests: 720, suits: 860 }, m: { folder: 1250, story: 1220, palette: 520, guests: 680, suits: 1210 } },
  'normandy-gallery': { d: { folder: 840, story: 780, palette: 440, guests: 720, suits: 860 }, m: { folder: 1230, story: 1170, palette: 520, guests: 680, suits: 1160 } },
};

const desktop = (h: Heights) =>
  threads(
    {
      folder: { height: h.folder, dots: [[480, 700]], points: [[480, 700], [620, 730], [780, 700], [860, 760], [820, h.folder]] },
      story: { height: h.story, points: [[820, 0], [900, 50], [1110, 90], [1206, 240], [1190, 470], [1080, h.story - 100], [900, h.story - 60], [770, h.story]] },
      palette: { height: h.palette, points: [[770, 0], [650, 50], [610, 170], [620, 330], [520, h.palette - 60], [380, h.palette]] },
      guests: { height: h.guests, points: [[380, 0], [620, 34], [960, 40], [1190, 110], [1232, 340], [1216, 580], [1090, h.guests]] },
      suits: { height: h.suits, bow: { x: 330, y: h.suits - 130, size: 1 }, points: [[1090, 0], [960, 50], [620, 40], [260, 50], [96, 170], [76, 420], [110, h.suits - 220]] },
    },
    121,
  );

const phone = (h: Heights) =>
  threads(
    {
      folder: { height: h.folder, dots: [[352, 60]], points: [[352, 60], [376, 150], [370, 320], [382, 640], [374, 900], [350, h.folder - 80], [280, h.folder]] },
      story: { height: h.story, points: [[280, 0], [350, 60], [381, 220], [374, 500], [381, 800], [300, h.story]] },
      palette: { height: h.palette, points: [[300, 0], [80, 34], [12, 140], [9, 300], [16, h.palette - 100], [200, h.palette]] },
      guests: { height: h.guests, points: [[200, 0], [340, 36], [381, 130], [384, 420], [376, 600], [300, h.guests]] },
      suits: { height: h.suits, bow: { x: 150, y: h.suits - 100, size: 0.8 }, points: [[300, 0], [80, 40], [10, 140], [8, 500], [12, 900], [24, h.suits - 130]] },
    },
    221,
  );

export const storyThreads = (page: StoryId) => ({ d: desktop(heights[page].d), m: phone(heights[page].m) });
