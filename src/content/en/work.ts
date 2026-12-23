import type { WorkText } from '../types';

export const work = {
  meta: {
    title: 'Wedding Invitation Website Examples — Prologue Invites',
    description: 'Examples of custom digital wedding invitations: a winter wedding in Tsaghkadzor, a garden behind misted glass, an Italian summer at Lake Sevan and two concepts for Normandy.',
  },
  crumb: 'WORK',
  title: 'Wedding invitation websites',
  lead: 'Examples of our digital wedding invitations: finished designs you can wear, and stories drawn from nothing. We always say which is a demo and which is a concept.',
  rows: [
    ['No. 04', 'The Garden Collection', 'ready to wear'],
    ['No. 03', 'Winter in Tsaghkadzor', 'concept'],
    ['No. 02', 'Two stories in Normandy', 'concepts'],
    ['No. 01', 'Lake Sevan', 'demo'],
    ['No. 05', 'yours?', 'empty for now'],
  ],
  garden: {
    title: 'A garden behind misted glass',
    text: 'A wedding invitation that opens on fogged glass: guests wipe a garden clear with a finger, then find the map, the day, the dress code and the reply. Three moods: Dusk, Mist and Night.',
    link: 'see the collection',
    note: 'three moods,\none garden',
    alt: 'Garden Dusk wedding invitation concept on a phone',
    wideAlt: 'Garden Dusk wedding invitation concept on a computer',
  },
  winter: {
    title: 'A winter wedding in Tsaghkadzor',
    text: 'A winter wedding invitation for a mountain resort: snow on the first screen, a film strip of the couple, chairlift tickets with their story, a map to the venue and the day drawn as a ski trail.',
    link: 'open Winter',
  },
  normandy: {
    title: 'One château, two stories',
    text: 'The same wedding in Normandy, drawn twice. A garden wedding invitation: an arch of columns and climbing roses, drawn line by line. And a vintage one, told as a private gallery: gilded frames, hanging lanterns, wine-red walls.',
    garden: 'a garden drawn by line',
    gallery: 'portraits by lantern light',
    note: 'two answers\nto one wedding',
  },
  sevan: {
    title: 'An Italian summer at Lake Sevan',
    text: 'An Italian-style wedding invitation: watercolour lemons, blue hydrangeas and a monogram for Anna and Mikhail. The day told hour by hour, the venue with directions and replies from guests.',
    link: 'open the invitation',
  },
  guide: {
    title: 'How to read these examples',
    paragraphs: [
      'Look at them as different answers to the same question: how should the first minute of your wedding feel? The winter in the mountains is bright and cold. The garden hides behind misted glass and lets the guest wipe it clean. The Italian summer is light and open, made for a long evening by water.',
      'Every example holds the same useful things underneath: the date and countdown, the story, the place, the dress code and a reply form, in English, Russian and Armenian.',
      'Open them on your own phone. That is where your guests will read yours, between a message from a cousin and the taxi to the church.',
    ],
    note: 'bring a photograph,\na fabric, a city\nor a song',
  },
  contact: {
    title: 'Tell us your story',
    text: 'To order a wedding invitation website, write to us: your names, the date and the place.',
    cta: 'write to us',
  },
} satisfies WorkText;
