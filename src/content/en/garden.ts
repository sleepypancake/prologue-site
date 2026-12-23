import type { GardenShared } from '../types';

export const garden = {
  kicker: 'No. 04, ready to wear',
  price: '$100, from two weeks',
  choose: 'choose a mood',
  back: 'see the collection',
  concept: 'concept',
  wipe: 'wipe the glass!',
  moods: {
    title: 'One garden, three times of day',
    text: 'Three designs with the same sections. Only the light changes, so you choose by the light you imagine.',
    others: 'The same garden, another hour',
    note: 'what light is\nyour wedding in?',
    open: 'open',
    here: 'you are here',
    items: {
      dusk: {
        name: 'Dusk',
        line: 'Plum glass and rose flowers, for a dinner that runs past dark',
        alt: 'Garden Dusk, a ready to wear wedding invitation',
      },
      mist: {
        name: 'Mist',
        line: 'Pale green glass, for a morning ceremony or a lunch in the garden',
        alt: 'Garden Mist, a ready to wear wedding invitation',
      },
      night: {
        name: 'Night',
        line: 'Green glass, for an evening that turns into night',
        alt: 'Garden Night, a ready to wear wedding invitation',
      },
    },
  },
  invented: 'Ani and David are a couple we invented.',
  guests: {
    title: 'What wedding guests see',
    text: 'All six screens, the photo gallery and the dashboard come with the $100 design: your names, your places and your day, in one language.',
    note: 'it all starts with one finger on the glass',
  },
  included: 'comes with the $100 design',
  placeholders: 'placeholders instead of photos',
  theirs: 'yours\nand theirs',
  replies: { alt: 'Guest replies in Prologue Studio, demo data', caption: 'Prologue Studio, demo data' },
  write: 'write to us',
  prices: 'compare the prices',
} satisfies GardenShared;
