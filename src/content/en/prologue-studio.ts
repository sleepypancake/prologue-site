import type { StudioText } from '../types';

export const prologueStudio = {
  meta: {
    title: 'Wedding Guest List and RSVP Tracker: Prologue Studio — Prologue Invites',
    description:
      'The dashboard behind your wedding website: keep the guest list, send every family a personal link, collect online RSVPs and menu choices, export for the venue.',
  },
  crumb: 'Prologue Studio',
  hero: {
    title: 'Wedding guest list and RSVP tracker',
    lead: 'The quiet room behind your wedding website. Keep the guest list, send every family a personal link and watch each online RSVP arrive, without a spreadsheet.',
    cta: 'write to us',
    prices: 'see prices',
  },
  film: {
    label: 'Play the Prologue Studio video',
    caption: 'seconds, no sound. Demo data.',
    jump: 'or jump to a part',
    chapters: ['Your whole wedding on one screen', 'A personal link for every family', 'A guest opens the invitation', 'And replies, once for the whole family', 'You see the reply straight away', 'The menu is already counted'],
  },
  overview: {
    title: 'Your whole wedding on one screen',
    text: 'Open the dashboard and you know where things stand: how many guests have replied, who you are still waiting for, what is left to do and which parts of the website are ready.',
    alt: 'Wedding dashboard: 11 of 15 guests have replied',
    note: '11 of 15 have answered',
  },
  links: {
    title: 'An invitation link for every family',
    text: 'Each family gets a link of its own, in its own language. Copy it and send it in any messenger. You see which invitations have gone out and which are still with you, and a link can be replaced or withdrawn.',
    alt: 'Guest list with a personal invitation link for every family',
    families: [['The Carters', 'sent'], ['Grandma Siranush', 'not sent yet'], ['Karen & Narine', 'replied'], ['Tigran & Lusine', 'replied']],
  },
  reply: {
    title: 'Online RSVP, once for the whole family',
    paragraphs: [
      'One person answers for everyone at the table: who is coming, who would like the fish, who needs the transfer.',
      'The questionnaire is yours. Ask about the menu, allergies or anything this wedding needs, in the order you like, and set the date by which you need the answers.',
    ],
    guestAlt: 'A guest opens the wedding invitation on a phone',
    formAlt: 'Online RSVP form for the whole family',
    source: 'the invitation is our Lake Sevan demo',
    note: 'once, for\neverybody',
  },
  numbers: {
    title: 'RSVP tracking without a spreadsheet',
    text: 'Invited, coming, not coming, still thinking. Open a family to read its answers. If somebody calls instead, write the reply in yourself, and export the whole list as a table when the venue asks for it.',
    alt: 'RSVP tracking: 15 invited, 11 coming, 3 not coming, 1 awaiting reply',
    note: 'the number for the venue',
  },
  kitchen: {
    title: 'The menu is already counted',
    text: 'How many dishes to order, and for whom. Every answer to every question is added up as it comes in: the main course, the seats in the bus, the allergies.',
    alt: 'Menu choices counted: meat 4, fish 3, vegetarian 4',
    bill: { title: 'For the kitchen', rows: [['meat', '4'], ['fish', '3'], ['vegetarian', '4'], ['to ask', '1']], thanks: 'thank you!' },
  },
  couples: {
    number: 'For two',
    kind: 'couples',
    title: 'The website stays yours',
    text: 'The time has moved, the address has changed, there is a better photograph. You change the words and the pictures yourselves, and your guests see the new version under the same link.',
    link: 'see what is included',
  },
  planners: {
    number: 'For many',
    kind: 'planners',
    title: 'Several weddings, one calm desk',
    text: 'Each wedding has its own guest list, its own replies and its own questions. You and your couple have separate access, so nobody forwards screenshots at midnight.',
    link: 'for wedding planners',
  },
  questions: {
    title: 'Questions about Prologue Studio',
    note: 'from the kitchen table',
    album: 'Questions, an album that scrolls sideways',
    called: 'Uncle Garnik called, coming!',
    alt: 'A guest opens the invitation in a phone browser',
    families: [['The Carters', '3'], ['Karen, Narine', '2'], ['Grandma Siranush', '1']],
    items: [
      ['Is it a separate app?', 'No. It opens in the browser, on a phone or a computer. Your guests only ever see the invitation.'],
      ['Can we use it without a Prologue website?', 'No, it is the back room of our invitation websites, and comes with every one of them.'],
      ['We already have a wedding guest list in Excel', 'Import it from Excel or CSV instead of typing it again.'],
      ['What if a guest does not reply online?', 'Write the answer in yourself, so the totals stay complete.'],
      ['Which languages does it speak?', 'English, Russian and Armenian, for you and for your guests.'],
      ['Can our planner see the replies?', 'Yes. You and your planner each have your own access.'],
    ],
  },
  contact: {
    title: 'Let the replies come to you',
    paragraphs: ['Tell us your names, the date and how many guests you expect. We will show you the dashboard and answer what is left to ask.'],
  },
} satisfies StudioText;
