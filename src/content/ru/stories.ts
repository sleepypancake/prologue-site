import type { StoriesShared } from '../types';

export const stories = {
  order: 'Как заказать',
  like: 'хочу такой же',
  write: 'написать нам',
  twin: 'вторая история',
  invented: {
    demo: 'Это демо: пара, дата и праздник придуманы для примера.',
    concept: 'Это концепт: пара, дата и праздник придуманы для примера.',
  },
} satisfies StoriesShared;
