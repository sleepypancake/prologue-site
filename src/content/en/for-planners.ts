import type { ServiceText } from '../types';

export const forPlanners = {
  meta: {
    title: 'Wedding Invitations for Planners: Guest List and RSVP — Prologue Invites',
    description:
      'Custom digital wedding invitations for wedding planners: import the guest list, send personal links, collect RSVPs and export the final numbers for the venue.',
  },
  crumb: 'FOR PLANNERS',
  hero: {
    title: 'Wedding invitations for planners',
    deck: 'One dashboard for the guest list, the invitations and the replies',
    lead: 'Your couple gets a wedding website designed for them. You get a working guest list: who was invited, who answered, what they will eat and who needs the transfer.',
    cta: 'TALK TO US ABOUT A WEDDING',
    coverAlt: 'Cover of a winter wedding invitation website with snowy mountains',
  },
  facts: [
    { value: 'XLSX · CSV', label: 'GUEST LIST IN AND OUT' },
    { value: 'one link', label: 'PER FAMILY' },
    { value: 'EN · RU · HY', label: 'LANGUAGE CHOSEN PER FAMILY' },
  ],
  story: {
    kicker: 'LESS CHASING',
    title: 'The part of the job nobody photographs',
    paragraphs: [
      'Two weeks before a wedding the questions are always the same. Who has not answered? How many vegetarian plates? Who is on the bus from Yerevan? When replies live in calls, chats and a spreadsheet, you collect them by hand.',
      'With Prologue Studio the couple and the planner work in one place. Guests answer on the invitation itself, and the numbers update as they do. When the venue asks for the final count, you export the list instead of counting messages.',
    ],
  },
  features: {
    kicker: 'IN THE DASHBOARD',
    title: 'What you can do for each wedding',
    items: [
      { title: 'Build the guest list', text: 'Group guests into families, mark plus ones and choose a language for each family. Import an existing list from Excel or CSV.' },
      { title: 'Hand out personal links', text: 'Each family has its own invitation link and a status; you send it in whichever messenger the family uses. A link can be replaced or withdrawn.' },
      { title: 'Collect replies', text: 'See who is coming, who is not and who is silent. Enter an answer yourself when a guest replies by phone.' },
      { title: 'Ask your own questions', text: 'Menu, transfer, allergies or anything this wedding needs: you set the questions and their order.' },
      { title: 'Set a reply date', text: 'Guests see the date by which you need their answer, so the venue gets numbers in time.' },
      { title: 'Export for the venue', text: 'Download guests and replies as a table for the restaurant, the driver and the seating plan.' },
    ],
  },
  studio: {
    kicker: 'PROLOGUE STUDIO',
    title: 'The replies at a glance',
    text: 'Invited, coming, not coming, not yet answered and plus ones sit at the top of the page, with each family below. The dashboard shown here is in Russian and filled with demo data.',
    alt: 'Guest replies in the planner dashboard, demo data',
  },
  steps: {
    kicker: 'WORKING TOGETHER',
    title: 'Four steps for each wedding',
    items: [
      { number: 'I', title: 'Brief', text: 'You or the couple tell us the story, the date, the place and the mood.' },
      { number: 'II', title: 'Design', text: 'We draw the invitation and you approve it with your couple.' },
      { number: 'III', title: 'Guests', text: 'The list goes into the dashboard and families receive their links.' },
      { number: 'IV', title: 'Replies', text: 'Answers arrive while you plan, and you export them when you need them.' },
    ],
    note: 'Planning several weddings this season? Tell us the dates and we will agree on the timing for each.',
  },
  price: {
    kicker: 'INVESTMENT',
    value: 'from $250',
    text: 'Each wedding is its own design and is quoted separately after the first call.',
    store: 'Looking for a ready-made design instead?',
  },
  questions: {
    kicker: 'QUESTIONS',
    items: [
      { question: 'Can the couple see the replies too?', answer: 'Yes. The couple and the planner each have their own access to the wedding.' },
      { question: 'We already have a guest list in Excel', answer: 'Import it from Excel or CSV instead of typing it again.' },
      { question: 'What if a guest does not use the link?', answer: 'Record their answer yourself, so the totals stay complete.' },
      { question: 'How early should we start?', answer: 'The website takes about two weeks. Start before the invitations need to go out.' },
    ],
  },
  works: { kicker: 'OUR ISSUES', title: 'Show your couple what is possible' },
  contact: {
    title: 'Plan the next wedding with us',
    text: 'Write to us with the date, the place and the approximate number of guests.',
  },
} satisfies ServiceText;
