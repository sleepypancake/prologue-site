import type { ArmenianText } from '../types';

export const armenianWedding = {
  meta: {
    title: 'Armenian Wedding Invitation Website in Three Languages — Prologue Invites',
    description:
      'An Armenian wedding invitation website in Armenian, Russian and English under one link, for weddings in Armenia and families spread across the world.',
  },
  crumb: 'ARMENIAN WEDDING',
  hero: {
    title: 'Armenian wedding invitation website',
    lead: 'One link in Armenian, Russian and English. For a wedding in Armenia with guests flying in, and for Armenian families far from home. Every guest reads the invitation in the language they think in.',
    cta: 'tell us about your wedding',
  },
  cards: [['to Yerevan', 'YEREVAN'], ['to Moscow', 'MOSCOW'], ['to Glendale', 'GLENDALE']],
  guests: {
    title: 'Guests from Yerevan and from everywhere else',
    paragraphs: [
      'An Armenian wedding rarely gathers people from one city. A paper card can only speak one language well, and a long message in a family chat gets lost by evening.',
      'Each family receives its own link, already set to their language. Armenian text is set in an Armenian typeface chosen for the design, so it looks as considered as the English page.',
      'For guests who travel, the invitation shows the church and the dinner venue on a map, the transfer from Yerevan and the date by which you need an answer.',
    ],
    cities: [['Glendale', 'an aunt'], ['Moscow', 'friends'], ['Lyon', 'cousins'], ['Yerevan', 'grandparents,\ntwo streets away']],
    note: 'one link\nfor all of them',
  },
  screens: {
    title: 'An Armenian wedding, explained kindly',
    items: [
      ['Names and date', 'The first screen greets the family in its own language.'],
      ['Church, dinner, dancing', 'The order of the day, so nobody misses the ceremony.'],
      ['The road there', 'Map, directions and the transfer from Yerevan.'],
      ['One answer per family', 'Who is coming, what they eat and whether they need a ride.'],
    ],
    source: 'Screens from our demo invitation for a wedding at Lake Sevan.',
  },
  questions: {
    title: 'Armenian wedding questions',
    note: 'families ask these first',
    read: 'read by you',
    tap: 'one tap, and the aunts\nare counted',
    alt: 'One reply for the whole family, on a phone',
    items: [
      ['Who checks the Armenian text?', 'You read and approve the text in every language before the invitation goes to guests.'],
      ['Will older relatives manage it?', 'The invitation opens from a link, with no app and no account. One person can answer for the whole family.'],
      ['We live abroad and marry in Armenia', 'Everything happens online, from the first call to the guest list.'],
      ['What does it cost?', 'Three languages come with a made to measure website, from $250.'],
    ],
  },
  contact: {
    title: 'Tell us about your wedding',
    paragraphs: ['Write to us in Armenian, Russian or English: your names, the date and the place.'],
  },
} satisfies ArmenianText;
