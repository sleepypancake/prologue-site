import type { ServiceText } from '../types';

export const weddingWebsite = {
  meta: {
    title: 'Custom Wedding Invitation Website with RSVP — Prologue Invites',
    description:
      'A custom wedding website designed for one couple: digital invitation with RSVP, schedule, map and dress code, in three languages. From $250, about two weeks.',
  },
  crumb: 'WEDDING WEBSITE',
  hero: {
    title: 'Custom wedding invitation website',
    deck: 'A wedding website designed around two people, never picked from a catalogue',
    lead: 'A digital wedding invitation with RSVP: one link instead of a paper card and a dozen messages. Your wedding guests see your story, the day, the way there and the dress code, and reply on the same page in their own language.',
    cta: 'TELL US YOUR STORY',
    coverAlt: 'Cover of a winter wedding invitation website with snowy mountains',
  },
  facts: [
    { value: 'from $250', label: 'INVESTMENT' },
    { value: 'two weeks', label: 'FIRST CALL TO LAUNCH' },
    { value: 'EN · RU · HY', label: 'ONE LINK, THREE LANGUAGES' },
  ],
  features: {
    kicker: 'INSIDE A WEDDING INVITATION WEBSITE',
    title: 'Everything your wedding guests need, in one place',
    items: [
      { screen: 'sevan-1', title: 'The cover', text: 'Your names, the date, a countdown and a monogram drawn for you.' },
      { screen: 'sevan-2', title: 'The day, hour by hour', text: 'From the welcome drink to the last dance.' },
      { screen: 'sevan-3', title: 'The place', text: 'The venue on a map, directions and a transfer if there is one.' },
      { screen: 'sevan-4', title: 'Dress code', text: 'A palette and examples, so guests know what to wear.' },
      { screen: 'sevan-5', title: 'Your wishes', text: 'Flowers, gifts and anything you want to ask for.' },
      { screen: 'sevan-6', title: 'The reply', text: 'Coming or not, the main course, the transfer, allergies.' },
    ],
    note: 'SCREENS FROM OUR DEMO INVITATION',
  },
  studio: {
    kicker: 'WEDDING RSVP · PROLOGUE STUDIO',
    title: 'Know who is coming to your wedding',
    text: 'Every family gets a personal invitation link. RSVP replies arrive in one dashboard: who comes, who cannot, who has not answered yet and who brings a plus one. Menu choices, transfer and allergies are there too, and the list can be exported for the venue.',
    alt: 'Wedding RSVP replies in Prologue Studio, demo data',
  },
  steps: {
    kicker: 'HOW A CUSTOM WEDDING WEBSITE IS MADE',
    title: 'About two weeks, six chapters',
    items: [
      { number: 'I', title: 'The first call', text: 'You tell us how you met, where the day happens and what you love.' },
      { number: 'II', title: 'Mood and palette', text: 'Colours, type and references gathered into one board you approve.' },
      { number: 'III', title: 'The design', text: 'Your monogram, illustrations and screens, drawn for your story.' },
      { number: 'IV', title: 'Movement', text: 'The design becomes a living page with soft animation.' },
      { number: 'V', title: 'Your guests', text: 'Each family receives its own link in their language.' },
      { number: 'VI', title: 'The replies', text: 'Answers arrive in one place while you plan the rest.' },
    ],
    note: 'To begin we only need your names, the date and the place. The schedule, photographs and the guest list can follow later.',
  },
  price: {
    kicker: 'INVESTMENT',
    value: 'from $250',
    text: 'A custom wedding invitation website: a personal design, three languages, guest links, RSVP replies and the dashboard. Every project is quoted after the first call.',
    store: 'Looking for a ready-made design instead?',
  },
  questions: {
    kicker: 'QUESTIONS',
    items: [
      { question: 'Is it a wedding website template?', answer: 'No. Each wedding invitation website is designed around one couple.' },
      { question: 'Do guests need an app to open a digital invitation?', answer: 'No. The wedding invitation opens from a link in the phone’s browser.' },
      { question: 'Can it be an Armenian wedding invitation?', answer: 'Yes. Armenian, English and Russian live under one link, and each guest reads their own.' },
      { question: 'Can we change details after sending it?', answer: 'Yes. Change the time or the address, and every guest sees the new one.' },
      { question: 'How long does it take?', answer: 'About two weeks from the first call to launch.' },
      { question: 'We are not getting married in Armenia', answer: 'We design wedding websites for couples worldwide, and everything happens online.' },
    ],
  },
  works: { kicker: 'OUR ISSUES', title: 'Wedding invitation website examples' },
  contact: {
    title: 'Tell us your story',
    text: 'To order a wedding invitation website, write to us: your names, the date and the place. We answer with the first ideas.',
  },
} satisfies ServiceText;
