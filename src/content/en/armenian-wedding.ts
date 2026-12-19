import type { ServiceText } from '../types';

export const armenianWedding = {
  meta: {
    title: 'Armenian Wedding Invitation Website in Three Languages — Prologue Invites',
    description:
      'An Armenian wedding invitation website in Armenian, Russian and English under one link, for weddings in Armenia and families spread across the world.',
  },
  crumb: 'ARMENIAN WEDDING',
  hero: {
    title: 'Armenian wedding invitation website',
    deck: 'One link in Armenian, Russian and English',
    lead: 'For a wedding in Armenia with guests flying in, and for Armenian families far from home. Every guest opens the same invitation and reads it in the language they think in.',
    cta: 'TELL US ABOUT YOUR WEDDING',
    coverAlt: 'Cover of a winter wedding invitation website with snowy mountains',
  },
  facts: [
    { value: 'Հ · Р · E', label: 'ARMENIAN, RUSSIAN, ENGLISH' },
    { value: 'one link', label: 'PER FAMILY' },
    { value: 'from $250', label: 'INVESTMENT' },
  ],
  story: {
    kicker: 'ONE FAMILY, MANY COUNTRIES',
    title: 'Guests from Yerevan and from everywhere else',
    paragraphs: [
      'An Armenian wedding rarely gathers people from one city. An aunt comes from Glendale, friends from Moscow, cousins from Lyon, and grandparents from two streets away. A paper card can only speak one language well, and a long message in a family chat gets lost by evening.',
      'A wedding invitation website keeps everything in one place. Each family receives its own link, already set to their language, and can switch at any moment. Armenian text is set in an Armenian typeface chosen for the design, so it looks as considered as the English page.',
      'For guests who travel, the invitation shows the church and the dinner venue on a map, the transfer from Yerevan and the date by which you need an answer. You see who is coming before you give the restaurant its count.',
    ],
  },
  features: {
    kicker: 'WHAT GUESTS SEE',
    title: 'An Armenian wedding, explained kindly',
    items: [
      { screen: 'sevan-1', title: 'Names and date', text: 'The first screen greets the family in its own language.' },
      { screen: 'sevan-2', title: 'Church, dinner, dancing', text: 'The order of the day, so nobody misses the ceremony.' },
      { screen: 'sevan-3', title: 'The road there', text: 'Map, directions and the transfer from Yerevan.' },
      { screen: 'sevan-6', title: 'One answer per family', text: 'Who is coming, what they eat and whether they need a ride.' },
    ],
    note: 'SCREENS FROM OUR DEMO INVITATION FOR A WEDDING AT LAKE SEVAN',
  },
  price: {
    kicker: 'INVESTMENT',
    value: 'from $250',
    text: 'Three languages are part of the website, not an extra page. Every project is quoted after the first call.',
    store: 'Looking for a ready-made design instead?',
  },
  questions: {
    kicker: 'QUESTIONS',
    items: [
      { question: 'Who checks the Armenian text?', answer: 'You read and approve the text in every language before the invitation goes to guests.' },
      { question: 'Will older relatives manage it?', answer: 'The invitation opens from a link, with no app and no account. One person can answer for the whole family.' },
      { question: 'We live abroad and marry in Armenia', answer: 'Everything happens online, from the first call to the guest list, so you do not need to be in Yerevan.' },
      { question: 'Can a guest reply by phone instead?', answer: 'Yes. You or your planner can enter the answer for them in the dashboard.' },
    ],
  },
  works: { kicker: 'OUR ISSUES', title: 'Invitations we have drawn' },
  contact: {
    title: 'Tell us about your wedding',
    text: 'Write to us in Armenian, Russian or English: your names, the date and the place.',
  },
} satisfies ServiceText;
