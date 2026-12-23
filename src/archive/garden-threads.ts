/** Красная нить страниц Garden: у коллекции и у каждого настроения свой набор блоков. */
import { threads, type DrawnSegment, type Segment } from './geometry';

const top = {
  d: { height: 800, dots: [[480, 214]], points: [[480, 214], [540, 166], [680, 152], [850, 176], [1050, 150], [1200, 190], [1232, 340], [1200, 560], [1060, 690], [900, 800]] },
  m: { height: 1130, dots: [[40, 410]], points: [[40, 410], [20, 450], [70, 480], [195, 488], [330, 474], [378, 560], [376, 800], [370, 1000], [300, 1090], [200, 1130]] },
} satisfies Record<string, Segment>;
const guests = {
  d: { height: 740, points: [[900, 0], [800, 40], [850, 84], [1020, 90], [1190, 140], [1232, 340], [1210, 620], [1100, 740]] },
  m: { height: 700, points: [[300, 0], [60, 24], [8, 84], [8, 400], [16, 640], [200, 700]] },
} satisfies Record<string, Segment>;
const photos = {
  d: { height: 640, points: [[1100, 0], [1190, 110], [1196, 350], [1100, 540], [820, 600], [580, 640]] },
  m: { height: 1040, points: [[200, 0], [340, 50], [380, 200], [372, 500], [380, 800], [300, 1040]] },
} satisfies Record<string, Segment>;
const idea = (from: number, mfrom: number) =>
  ({
    d: { height: 640, points: [[from, 0], [1090, 60], [1180, 200], [1176, 420], [1070, 580], [900, 640]] },
    m: { height: 960, points: [[mfrom, 0], [372, 60], [380, 260], [374, 520], [380, 840], [300, 960]] },
  }) satisfies Record<string, Segment>;
const contact = (from: number, mfrom: number) =>
  ({
    d: { height: 700, bow: { x: 330, y: 250, size: 1 }, points: [[from, 0], [150, 60], [120, 150]] },
    m: { height: 800, bow: { x: 150, y: 84, size: 0.8 }, points: [[mfrom, 0], [36, 26], [24, 100]] },
  }) satisfies Record<string, Segment>;

type Part = 'top' | 'moods' | 'idea' | 'guests' | 'photos' | 'studio' | 'others' | 'contact';
const draw = (parts: Partial<Record<Part, Segment>>, seed: number): Partial<Record<Part, DrawnSegment>> => threads(parts as Record<Part, Segment>, seed);

const collection = (side: 'd' | 'm') =>
  draw(
    {
      top: top[side],
      moods:
        side === 'd'
          ? { height: 1110, points: [[900, 0], [720, 46], [420, 40], [130, 110], [56, 280], [110, 430], [230, 440], [420, 376], [600, 344], [790, 376], [970, 450], [1130, 450], [1224, 560], [1216, 820], [1110, 1000], [960, 1110]] }
          : { height: 1440, points: [[200, 0], [60, 40], [10, 150], [14, 250], [110, 300], [280, 280], [376, 340], [380, 560], [290, 680], [150, 664], [40, 700], [8, 860], [16, 1010], [110, 1060], [270, 1046], [374, 1120], [376, 1300], [300, 1440]] },
      idea: idea(960, 300)[side],
      guests: guests[side],
      photos: photos[side],
      studio:
        side === 'd'
          ? { height: 600, points: [[580, 0], [540, 70], [552, 260], [530, 460], [400, 560], [240, 600]] }
          : { height: 780, points: [[300, 0], [60, 24], [8, 84], [8, 400], [8, 680], [60, 780]] },
      contact: contact(240, 60)[side],
    },
    side === 'd' ? 111 : 211,
  );

/** У Night нет галереи: отрезок пропускается, соседи сходятся без разрыва. */
const mood = (side: 'd' | 'm', album: boolean) =>
  draw(
    {
      top: top[side],
      idea: idea(900, 200)[side],
      guests: guests[side],
      ...(album && { photos: photos[side] }),
      others:
        side === 'd'
          ? { height: 800, points: [album ? [580, 0] : [1100, 0], album ? [600, 50] : [900, 34], [700, 110], [840, 124], [1000, 100], [1150, 140], [1216, 300], [1200, 580], [1080, 728], [800, 762], [420, 754], [240, 800]] }
          : { height: 990, points: [album ? [300, 0] : [200, 0], [360, 24], [376, 130], [280, 196], [110, 210], [14, 290], [10, 460], [130, 576], [290, 590], [376, 660], [380, 860], [200, 990]] },
      contact: contact(240, 200)[side],
    },
    side === 'd' ? 121 : 221,
  );

export const gardenThreads = {
  collection: { d: collection('d'), m: collection('m') },
  album: { d: mood('d', true), m: mood('m', true) },
  plain: { d: mood('d', false), m: mood('m', false) },
};
