/** Красная нить страниц о данных, согласии и условиях: идёт по полю рядом с листом. */
import type { Lang } from '../i18n';
import { threads } from './geometry';
import { letterThread } from './letter';

export type DocumentId = 'privacy' | 'consent' | 'terms';

/** Высота листа вместе с вкладками: [компьютер, телефон]. Растёт с текстом, после правок измерить заново. */
export const documentHeight: Record<DocumentId, Record<Lang, readonly [number, number]>> = {
  privacy: { en: [2437, 3265], ru: [2349, 3380], hy: [2478, 3646] },
  consent: { en: [1311, 1781], ru: [1445, 1913], hy: [1437, 1997] },
  terms: { en: [2284, 3227], ru: [2196, 3043], hy: [2337, 3255] },
};

export function documentThreads(id: DocumentId, lang: Lang) {
  const [tall, mtall] = documentHeight[id][lang];
  const [h, mh] = [tall + 250, mtall + 220];
  return {
    h, mh,
    desktop: threads({
      top: { height: h, dots: [[372, 120]], points: [[372, 120], [300, 146], [120, 160], [64, 260], [56, 560], [70, h * 0.45], [52, h * 0.65], [66, h * 0.85], [110, h]] },
      contact: letterThread(110, 24).d,
    }, 341),
    phone: threads({
      top: { height: mh, dots: [[352, 132]], points: [[352, 132], [378, 200], [381, mh * 0.3], [383, mh * 0.6], [380, mh - 130], [300, mh - 36], [120, mh - 30], [24, mh]] },
      contact: letterThread(110, 24).m,
    }, 351),
  };
}
