import type { HomeText } from '../types';

export const home = {
  meta: {
    title: 'Custom Wedding Invitation Websites — Prologue Invites',
    description:
      'Custom wedding invitation websites designed around one couple, with RSVP and personal guest links, in English, Russian and Armenian. From $250.',
  },
  header: {
    issue: 'ISSUE №03 · WINTER',
    sections: { issues: 'ISSUES', process: 'PROCESS', planners: 'FOR PLANNERS', enquire: 'ENQUIRE' },
  },
  cover: {
    serviceName: 'Custom wedding invitation websites',
    tagline: 'Every love story begins here',
    lead: 'Wedding websites drawn for two people. Never picked from a catalogue.',
    cta: 'TELL US YOUR STORY',
    listTitle: 'ON THE COVER',
    slides: [
      { label: 'TSAGHKADZOR · WINTER', caption: 'Snow and a ski pass for two', alt: 'Winter mountain wedding invitation concept for Tsaghkadzor' },
      { label: 'GARDEN · DUSK', caption: 'A garden behind misted glass', alt: 'Garden Dusk wedding invitation concept' },
      { label: 'NORMANDY · GARDEN', caption: 'A garden drawn by line', alt: 'Concept wedding invitation with a floral arch' },
      { label: 'NORMANDY · GALLERY', caption: 'Portraits by lantern light', alt: 'Concept wedding invitation in vintage style' },
      { label: 'LAKE SEVAN', caption: 'Lemons and hydrangeas', alt: 'Demo wedding invitation: Italian summer at Lake Sevan' },
    ],
  },
  manifesto: { first: 'No catalogue.', second: 'No copies.', third: 'Only your story.' },
  winter: {
    issue: 'ISSUE №03 · WINTER',
    title: 'A winter wedding in Tsaghkadzor',
    text: 'A mountain wedding invitation website: snowy peaks on the first screen, the story told on chairlift tickets, the day drawn as a ski trail and a ski pass to add the date to the calendar.',
    link: 'OPEN THE WINTER ISSUE →',
    alt: 'Screen recording of the winter wedding invitation on a phone',
    wideAlt: 'The winter wedding invitation on a computer screen',
  },
  garden: {
    issue: 'ISSUE №04 · GARDEN COLLECTION',
    title: 'The Garden Collection',
    text: 'A garden behind misted glass: guests wipe it clean with a finger and the invitation opens. Three moods (Dusk, Mist and Night) with one set of sections, a photo gallery for guests and a dashboard for the couple.',
    link: 'OPEN THE GARDEN ISSUE →',
    alt: 'Screen recording of the Garden Dusk wedding invitation on a phone',
    wideAlt: 'The Garden Dusk wedding invitation on a computer screen',
  },
  sevan: {
    issue: 'ISSUE №01',
    title: 'An Italian Summer at Lake Sevan',
    text: 'An Italian-style wedding invitation website with watercolour lemons, blue hydrangeas and a monogram made for Anna and Mikhail. Three languages, a countdown, the schedule and guest replies.',
    link: 'OPEN THE INVITATION →',
    alt: 'Screen recording of the Lake Sevan demo wedding invitation',
  },
  normandy: {
    issue: 'ISSUE №02',
    title: 'One château, two stories',
    text: 'One wedding in Normandy, two digital wedding invitations: a garden drawn line by line, and a gallery of portraits lit by lanterns.',
    link: 'SEE BOTH CONCEPTS →',
    gardenAlt: 'Screen recording of the garden wedding invitation concept',
    galleryAlt: 'Screen recording of the gallery wedding invitation concept',
  },
  yours: { issue: '✦ ISSUE №05', title: 'This one is yours', cta: 'START YOUR ISSUE' },
  process: {
    kicker: 'HOW A CUSTOM WEDDING WEBSITE IS MADE',
    title: 'About two weeks, six chapters',
    steps: [
      { number: 'I', title: 'The first call', text: 'You tell us how you met, where the day happens and what you love.' },
      { number: 'II', title: 'Mood and palette', text: 'Colours, type and references gathered into one board you approve.' },
      { number: 'III', title: 'The design', text: 'Your monogram, illustrations and screens, drawn for your story.' },
      { number: 'IV', title: 'Movement', text: 'The design becomes a living page with soft animation.' },
      { number: 'V', title: 'Your guests', text: 'Each family receives its own invitation link in their language.' },
      { number: 'VI', title: 'The replies', text: 'RSVP answers arrive in one place while you plan the rest.' },
    ],
    more: 'WHAT IS INSIDE A WEDDING WEBSITE →',
  },
  studio: {
    kicker: 'PROLOGUE STUDIO · FOR COUPLES AND PLANNERS',
    title: 'One link for every wedding guest',
    text: 'Guest list, personal invitations, RSVP replies and questions — in one dashboard. Change the time or the address, and every guest sees it.',
    alt: 'Guest replies in Prologue Studio, demo data',
    more: 'WEDDING INVITATIONS FOR PLANNERS →',
  },
  price: {
    kicker: 'INVESTMENT',
    value: 'from $250',
    text: 'A custom wedding invitation website: personal design, three languages, guest links, RSVP replies and the dashboard. Every project is quoted after the first call.',
  },
  questions: {
    kicker: 'QUESTIONS',
    items: [
      { question: 'Is it a wedding website template?', answer: 'No. Each wedding invitation website is designed around one couple.' },
      { question: 'Which languages can the invitation speak?', answer: 'English, Russian and Armenian under one link, so an Armenian wedding invitation reads naturally to every guest.' },
      { question: 'How long does it take?', answer: 'About two weeks from the first call to launch.' },
      { question: 'We are not getting married in Armenia', answer: 'We design wedding websites for couples worldwide, and everything happens online.' },
    ],
  },
  contact: {
    title: 'Tell us your story',
    text: 'To order a wedding invitation website, write to us: your names, the date and the place. We answer with the first ideas.',
  },
} satisfies HomeText;
