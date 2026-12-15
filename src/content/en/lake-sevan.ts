import type { ProjectText } from '../types';

export const lakeSevan = {
  meta: {
    title: 'Italian-Style Wedding Invitation at Lake Sevan — Prologue Invites',
    description:
      'A demo Italian-style wedding invitation website: watercolour lemons, blue hydrangeas, a monogram, schedule, map, dress code and RSVP in three languages.',
  },
  crumb: 'LAKE SEVAN',
  issue: 'ISSUE №01 · ITALIAN-STYLE WEDDING INVITATION',
  title: 'An Italian Summer',
  titleAccent: 'at Lake Sevan',
  intro: 'A watercolour wedding invitation with lemons, hydrangeas and a lake.',
  videoCaption: 'SCREEN RECORDING · DEMO',
  videoAlt: 'Screen recording of the Lake Sevan demo wedding invitation',
  story: {
    kicker: 'THE STORY',
    title: 'An Italian-style wedding invitation',
    paragraphs: [
      'Anna and Mikhail are a couple we invented to show what a wedding invitation website can hold. Their wish: an evening in the spirit of Lake Como, on the shore of Lake Sevan.',
      'So the digital wedding invitation reads like a slow Italian day. A watercolour church above the water, lemons and blue hydrangeas around the monogram, a little boat that sails down the programme from the aperitivo to the fireworks.',
      'Italian chapter titles set the mood, while everything a guest must understand stays in their own language. The transfer from Yerevan and the reply date are stated plainly, because a pretty page still has to get people to the church on time.',
    ],
  },
  facts: [
    { label: 'Languages', value: 'English · Russian · Armenian' },
    { label: 'Inside', value: 'Countdown · schedule · map · transfer · dress code · replies' },
    { label: 'Type', value: 'Classic serif with a quiet sans' },
  ],
  palette: { kicker: 'THE PALETTE', title: 'Colours of an Italian summer wedding', colors: ['Lake blue', 'Lemon', 'Olive', 'Cream'] },
  pages: {
    kicker: 'THE PAGES',
    title: 'What wedding guests see in the invitation',
    captions: [
      'The cover: monogram, date and countdown',
      'The programme, hour by hour',
      'The place, with map and directions',
      'Dress code in the colours of summer',
      'Wishes, instead of a gift list',
      'The reply, saved on the same page',
    ],
  },
  notes: {
    title: 'Who an Italian wedding theme suits',
    paragraphs: [
      'A summer date, a ceremony near water and a dinner that runs late: that is the setting this invitation was drawn for. It also works for a garden restaurant, a vineyard or a terrace, anywhere the evening is meant to feel unhurried.',
      'For your own wedding the lake, the church and the flowers change with you. The structure stays, because guests need it: when to arrive, where to go, what to wear and how to answer. Tell us which places and small things belong to your story, and they take the place of the lemons.',
      'Before anything goes to guests you see the whole website on your own phone, in every language, and ask for changes.',
    ],
  },
  next: 'NEXT ISSUES · CONCEPTS',
  contact: {
    title: 'Now, your story',
    text: 'A custom wedding invitation website like this one, but about the two of you. Designed from scratch, from $250, in about two weeks.',
  },
} satisfies ProjectText;
