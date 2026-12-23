import type { StoryText } from '../types';

export const lakeSevan = {
  meta: {
    title: 'Italian-Style Wedding Invitation at Lake Sevan — Prologue Invites',
    description: 'A demo Italian-style wedding invitation website: watercolour lemons, blue hydrangeas, a monogram, schedule, map, dress code and RSVP in three languages.',
  },
  title: 'An Italian summer at Lake Sevan',
  intro: 'A watercolour wedding invitation with lemons, hydrangeas and a lake.',
  facts: [
    ['Languages', 'English, Russian, Armenian'],
    ['Inside', 'Countdown, schedule, map, transfer, dress code, replies'],
    ['Type', 'Classic serif with a quiet sans'],
  ],
  alt: 'Screen recording of the Lake Sevan demo wedding invitation',
  note: 'a little boat sails\nthrough the day',
  story: {
    title: 'An Italian-style wedding invitation',
    paragraphs: [
      'Anna and Mikhail are a couple we invented to show what a wedding invitation website can hold. Their wish: an evening in the spirit of Lake Como, on the shore of Lake Sevan.',
      'So the digital wedding invitation reads like a slow Italian day. A watercolour church above the water, lemons and blue hydrangeas around the monogram, a little boat that sails down the programme from the aperitivo to the fireworks.',
      'Italian chapter titles set the mood, while everything a guest must understand stays in their own language. The transfer from Yerevan and the reply date are stated plainly, because a pretty page still has to get people to the church on time.',
    ],
  },
  card: { note: 'an evening\nlike Lake Como', names: 'Anna & Mikhail', caption: 'what they asked for' },
  palette: {
    title: 'Colours of an Italian summer wedding',
    text: 'The lake, the lemons and the olive trees: the colours came from the watercolours of the invitation.',
    colors: ['Lake blue', 'Lemon', 'Olive', 'Cream'],
  },
  guests: { title: 'What wedding guests see in the invitation', note: 'dresses and suits, in watercolour' },
  captions: [
    'The cover: monogram, date and countdown',
    'The programme, hour by hour',
    'The place, with map and directions',
    'Dress code in the colours of summer',
    'Wishes, instead of a gift list',
    'The reply, saved on the same page',
  ],
  suits: {
    title: 'Who an Italian wedding theme suits',
    paragraphs: [
      'A summer date, a ceremony near water and a dinner that runs late: that is the setting this invitation was drawn for. It also works for a garden restaurant, a vineyard or a terrace, anywhere the evening is meant to feel unhurried.',
      'For your own wedding the lake, the church and the flowers change with you. The structure stays, because guests need it: when to arrive, where to go, what to wear and how to answer. Tell us which places and small things belong to your story, and they take the place of the lemons.',
    ],
  },
  last: 'the reply, saved',
  yours: 'Dreaming of a slow evening by the water? This folder starts with your names.',
} satisfies StoryText;
