import type { WebsiteText } from '../types';

export const weddingWebsite = {
  meta: {
    title: 'Custom Wedding Invitation Website with RSVP — Prologue Invites',
    description:
      'A custom wedding website designed for one couple: digital invitation with RSVP, schedule, map and dress code, in three languages. From $250, from two weeks.',
  },
  crumb: 'WEDDING WEBSITE',
  hero: {
    title: 'Custom wedding invitation website',
    lead: 'A digital wedding invitation with RSVP: one link instead of a paper card and a dozen messages. Your guests see your story, the day, the way there and the dress code, and reply on the same page in their own language.',
    cta: 'tell us your story',
    prices: 'see prices',
    note: 'instead of\na dozen messages',
    alt: 'Paper invitation in its envelope: Ani and David, an example',
    stamp: 'page 1',
    invented: 'Ani and David are a couple we invented.',
  },
  guests: {
    title: 'Everything your wedding guests need, in one place',
    items: [
      ['The cover', 'Your names, the date, a countdown and a monogram drawn for you.'],
      ['The day, hour by hour', 'From the welcome drink to the last dance.'],
      ['The place', 'The venue on a map, directions and a transfer if there is one.'],
      ['Dress code', 'A palette and examples, so guests know what to wear.'],
      ['Your wishes', 'Flowers, gifts and anything you want to ask for.'],
      ['The reply', 'Coming or not, the main course, the transfer, allergies.'],
    ],
    coverAlt: 'Cover of the Lake Sevan demo invitation',
    day: { title: 'The day', rows: [['15:30', 'welcome aperitivo'], ['16:00', 'ceremony'], ['18:00', 'dinner'], ['20:00', 'dancing']] },
    mapAlt: 'Route to the venue on a contour map',
    wish: 'peonies,\nand one good\nsong',
    reply: { title: 'Will you join us?', rows: ['Lilit', 'Monte', 'Transfer'], yes: 'yes', no: 'no' },
    source: 'The cover is from our Lake Sevan demo.',
  },
  studio: {
    title: 'Know who is coming to your wedding',
    text: 'Every family gets a personal invitation link. RSVP replies arrive in one dashboard: who comes, who cannot, who has not answered yet and who brings a plus one. Menu choices, transfer and allergies are there too.',
    link: 'look inside Prologue Studio',
    alt: 'Wedding RSVP replies in Prologue Studio, demo data',
    caption: 'Prologue Studio, demo data',
    note: 'no more spreadsheets',
  },
  steps: {
    title: 'From two weeks, six chapters',
    items: [
      ['The first call', 'You tell us how you met, where the day happens and what you love.'],
      ['Mood and palette', 'Colours, type and references gathered into one board you approve.'],
      ['The design', 'Your monogram, illustrations and screens, drawn for your story.'],
      ['Movement', 'The design becomes a living page with soft animation.'],
      ['Your guests', 'Each family receives its own link in their language.'],
      ['The replies', 'Answers arrive in one place while you plan the rest.'],
    ],
    start: 'To begin we only need your names, the date and the place.',
  },
  ways: { title: 'Three ways to begin', link: 'compare them' },
  questions: {
    title: 'Wedding website questions',
    note: 'glued in as they came',
    alt: 'Garden Dusk on a phone',
    calendar: ['two weeks', 'days'],
    items: [
      ['Is it a wedding website template?', 'Ready to wear is a finished design, made out to your names. Made to measure is drawn from nothing, for one couple.'],
      ['Do guests need an app?', 'No. The digital invitation opens from a link in the phone’s browser.'],
      ['Can it be an Armenian wedding invitation?', 'Yes. Made to measure keeps Armenian, English and Russian under one link, and each guest reads their own. Ready to wear comes in one language, and it can be Armenian.'],
      ['Can we change details after sending it?', 'Yes. Change the time or the address, and every guest sees the new one.'],
      ['How long does it take?', 'From two weeks, from the first call to launch.'],
      ['We are not getting married in Armenia', 'We design wedding websites for couples worldwide, and everything happens online.'],
    ],
  },
  contact: {
    title: 'Tell us your story',
    paragraphs: ['To order a wedding invitation website, write to us: your names, the date and the place. We answer with the first ideas.'],
  },
} satisfies WebsiteText;
