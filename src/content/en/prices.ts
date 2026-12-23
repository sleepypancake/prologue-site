import type { PricesText } from '../types';

export const prices = {
  meta: {
    title: 'Wedding Website Prices — Prologue Invites',
    description: 'Wedding invitation website prices: a ready to wear design for $100, a website drawn for you for $250, and the full editorial, on screen and on paper, for $1,000.',
  },
  crumb: 'Prices',
  title: 'Three ways to begin',
  lead: 'Choose a finished design, have a new one drawn, or give us the whole wedding. A website takes from two weeks, from the first call to launch.',
  offers: [
    {
      name: 'Ready to wear',
      price: '$100',
      lead: 'A design from our collection, made out to your names.',
      items: [
        'one of the finished designs',
        'your names, places and plan of the day, filled in by us',
        'one language',
        'a personal link for every family, replies in one place',
        'a photo gallery your guests add to',
        'a dashboard where you change words and photos yourselves',
      ],
      link: 'choose a design',
    },
    {
      name: 'Made to measure',
      price: '$250',
      lead: 'A website drawn from nothing, around the two of you.',
      items: [
        'your own monogram, illustrations and screens',
        'as many languages as your guests speak',
        'a photo gallery your guests add to',
        'a personal link for every family, replies in one place',
        'a dashboard where you change words and photos yourselves',
        'drawn together with your stationery designer, if you have one',
      ],
      link: 'tell us your story',
    },
    {
      name: 'Full editorial',
      price: '$1,000',
      lead: 'The whole wedding as one edition: on screen, on paper and afterwards.',
      items: [
        'everything in made to measure',
        'a save the date page, sent out first',
        'matching paper: invitation, menu, place cards and seating plan, files ready to print',
        'your venue, drawn',
        'your own web address',
        'the epilogue: the site becomes your album and stays online as long as you like',
      ],
      link: 'plan it together',
    },
  ],
  folder: 'the whole story',
  table: {
    title: 'What changes from one to the next',
    heads: [['$100', 'you choose'], ['$250', 'we draw'], ['$1,000', 'the whole wedding']],
    rows: [
      {
        name: 'The drawing',
        cells: ['finished, from the collection', 'new, only yours', 'new, with your venue in it'],
      },
      { name: 'Languages', cells: ['one', 'as many as you need', 'as many as you need'] },
      { name: 'Photo gallery', cells: ['guests add their photos', 'guests add their photos', 'and it becomes your album'] },
      {
        name: 'Your own dashboard',
        cells: ['words, photos and replies', 'words, photos and replies', 'words, photos and replies'],
      },
      { name: 'Rounds of changes', cells: ['the drawing stays as it is', 'three', 'three on screen, three on paper'] },
      { name: 'On paper', cells: ['', 'side by side with your designer', 'invitation, menu, cards, seating plan'] },
      { name: 'After the wedding', cells: ['online for 90 days', 'online for 90 days', 'as long as you like'] },
    ],
    none: 'not included',
  },
  paper: {
    title: 'One hand, on paper and on screen',
    text: 'If a stationery designer is already drawing your paper, we work as a pair. One palette, one monogram, one set of flowers: the envelope and the website open the same story.',
    note: 'same garden,\nboth places',
    card: 'together\nwith their families',
    caption: 'Garden Dusk, concept',
    alt: 'Garden Dusk invitation concept on a phone',
  },
  questions: [
    [
      'Can we change a ready to wear design?',
      'Names, words, places and dates are yours. The drawing stays as it is. For a new drawing, choose made to measure.',
    ],
    ['Which languages can it speak?', 'The ones your guests speak. Name them at the first call.'],
    ['How long does it take?', 'From two weeks, from the first call to launch.'],
    ['We are not getting married in Armenia', 'We work with couples worldwide, and everything happens online.'],
  ],
  contact: {
    title: 'Not sure which one?',
    text: 'A date and a place are enough to begin. We will suggest, and say so if the smaller one is enough.',
    cta: 'write to us',
    planners: 'Do you plan weddings for others?',
    plannersLink: 'There is a separate page for agencies and studios',
  },
} satisfies PricesText;
