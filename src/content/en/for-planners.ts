import type { PlannersText } from '../types';

export const forPlanners = {
  meta: {
    title: 'Wedding Invitations for Planners: Guest List and RSVP — Prologue Invites',
    description:
      'Custom digital wedding invitations for wedding planners: import the guest list, send personal links, collect RSVPs and export the final numbers for the venue.',
  },
  crumb: 'FOR PLANNERS',
  hero: {
    title: 'Wedding invitations for planners',
    lead: 'Your couple gets a wedding website designed for them. You get a working guest list: who was invited, who answered, what they will eat and who needs the transfer.',
    cta: 'talk to us about a wedding',
  },
  list: {
    title: 'Guest list, two weeks before',
    rows: [
      ['The Petrosyans', '4', '1 vegetarian'],
      ['Aunt Anahit', '1', 'by phone'],
      ['Karen and Lusine', '2', '?'],
      ['The Dubois family', '3', 'transfer'],
      ['Grandfather Hrant', '1', ''],
      ['Masha and Ilya', '2', 'cannot come'],
      ['Uncle Garnik', '2', '?'],
    ],
    example: 'an example, the names are made up',
  },
  job: {
    title: 'The part of the job nobody photographs',
    paragraphs: [
      'Two weeks before a wedding the questions are always the same. When replies live in calls, chats and a spreadsheet, you collect them by hand.',
      'With Prologue Studio the couple and the planner work in one place. Guests answer on the invitation itself, and the numbers update as they do. When the venue asks for the final count, you export the list.',
    ],
    notes: ['who has not answered?', 'how many vegetarians?', 'who is on the bus?'],
  },
  studio: {
    title: 'The replies at a glance',
    text: 'Invited, coming, not coming, not yet answered and plus ones sit at the top of the page, with each family below.',
    link: 'look inside Prologue Studio',
    alt: 'Guest replies in the planner dashboard: 15 invited, 11 coming',
    caption: 'Prologue Studio, demo data',
    note: 'the number\nfor the venue',
  },
  six: {
    title: 'What you can do for each wedding',
    items: [
      ['Build the guest list', 'Group guests into families, mark plus ones, choose a language for each. Import a list from Excel or CSV.'],
      ['Hand out personal links', 'Each family has its own invitation link and a status. A link can be replaced or withdrawn.'],
      ['Collect replies', 'See who is coming, who is not and who is silent. Enter an answer yourself when a guest calls.'],
      ['Ask your own questions', 'Menu, transfer, allergies or anything this wedding needs, in your order.'],
      ['Set a reply date', 'Guests see the date by which you need their answer, so the venue gets numbers in time.'],
      ['Export for the venue', 'Guests and replies as a table for the restaurant, the driver and the seating plan.'],
    ],
  },
  four: {
    title: 'Four steps for each wedding',
    items: [
      ['Brief', 'You or the couple tell us the story, the date, the place and the mood.'],
      ['Design', 'We draw the invitation, and you approve it with your couple.'],
      ['Guests', 'The list goes into the dashboard, and families receive their links.'],
      ['Replies', 'Answers arrive while you plan, and you export them when you need them.'],
    ],
  },
  questions: [
    ['Can the couple see the replies too?', 'Yes. The couple and the planner each have their own access to the wedding.'],
    ['We already have a guest list in Excel', 'Import it from Excel or CSV instead of typing it again.'],
    ['What if a guest does not use the link?', 'Record their answer yourself, so the totals stay complete.'],
    ['What does it cost?', 'A made to measure website starts from $250. Each wedding is quoted after the first call.'],
  ],
  contact: {
    title: 'Plan the next wedding with us',
    paragraphs: [
      'Agencies and studios have their own terms with us. They depend on how many weddings you have in a season, so we agree on them with you directly.',
      'One wedding is a good beginning too.',
    ],
  },
} satisfies PlannersText;
