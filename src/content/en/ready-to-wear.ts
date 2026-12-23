import type { StoreText } from '../types';

export const readyToWear = {
  meta: {
    title: 'Ready to Wear Wedding Websites — Prologue Invites',
    description: 'Ready to wear wedding invitation websites for $100: choose a finished design, send us your names, places and plan of the day, and we fill it in for you.',
  },
  crumb: 'Ready to wear',
  kicker: 'Ready to wear',
  title: 'Ready to wear wedding websites',
  lead: 'Finished wedding invitation designs, waiting for a name. Choose one from the rail, send us your day, and we fill it in for you.',
  price: '$100, from two weeks',
  see: 'see the rail',
  tag: {
    label: 'made out to',
    placeholder: 'your names',
    rows: [
      ['fits', 'two people and all their guests'],
      ['made of', 'one link, no app'],
      ['care', 'we fill it in, you say yes'],
    ],
    note: 'write your names here\nand look at the tags below',
  },
  demo: 'Ani & David',
  rail: {
    title: 'On the rail now',
    text: 'Three designs from the Garden Collection. The sections are the same, only the light changes.',
    caption: 'The couple is invented. Point at a print to see its real colours.',
  },
  goods: [
    {
      line: 'Plum glass and rose flowers, for a dinner that runs past dark.',
      alt: 'Garden Dusk, a ready to wear wedding invitation',
    },
    {
      line: 'Pale green glass, for a morning ceremony or a lunch in the garden.',
      alt: 'Garden Mist, a ready to wear wedding invitation',
    },
    {
      line: 'Green glass, for an evening that turns into night.',
      alt: 'Garden Night, a ready to wear wedding invitation',
    },
  ],
  pick: 'choose',
  open: 'open it',
  next: {
    title: 'The next pin is free',
    text: 'The next design will hang here. If you are looking for a mood that is not on the rail yet, tell us: a sea, a city, a winter.',
    link: 'tell us the mood',
    free: 'being drawn',
    note: 'what should\nwe draw next?',
  },
  inside: {
    title: 'What comes with it',
    yours: 'Yours: the names, the words, the places, the date.',
    ours: 'Ours: the drawing. It stays as it is.',
    more: 'A new drawing, several languages, a photo gallery and a dashboard of your own come with made to measure, $250.',
    compare: 'compare the three ways',
    note: 'nothing to fill in\nby yourselves',
    total: 'total',
  },
  steps: {
    title: 'Three small steps',
    items: [
      ['Choose', 'Pick a design from the rail. If you are between two, tell us, and we will help.'],
      ['Send us your day', 'Names, places, the plan of the day and the guest list.'],
      ['Read it and say yes', 'We fill everything in. You read it, and every family gets its own link.'],
    ],
  },
  questions: {
    title: 'Before you choose',
    items: [
      [
        'Can another couple have the same one?',
        'Yes. A ready to wear design can be chosen more than once, each time with other names and another day. If you want one that nobody else has, choose made to measure.',
      ],
      [
        'Which language is it in?',
        'In the one you choose: English, Russian or Armenian. Several languages under one link come with made to measure.',
      ],
      [
        'Can we change the colours?',
        'No, the drawing and its colours stay. That is why it takes less time and costs less.',
      ],
      ['When will it be ready?', 'From two weeks after you send us your day.'],
    ],
    calendar: ['two weeks', 'days'],
  },
  order: {
    card: 'Order card',
    title: 'Make it yours',
    text: 'Send us these three lines. We will write back with what else we need and how to pay. Nothing is charged here.',
    rows: [['design', 'Dusk, Mist or Night'], ['names', 'your names'], ['day', 'the date and the city']],
    write: 'write to us',
    note: 'the design you choose\nis written in here',
  },
} satisfies StoreText;
