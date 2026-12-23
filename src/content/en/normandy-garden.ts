import type { StoryText } from '../types';

export const normandyGarden = {
  meta: {
    title: 'Garden Wedding Invitation with a Floral Arch — Prologue Invites',
    description: 'A concept garden wedding invitation website: a line-drawn floral arch that blooms around the names, portraits under arches, dress code palette and RSVP.',
  },
  title: 'A garden drawn by line',
  intro: 'A concept for an autumn wedding at a château in Normandy.',
  facts: [
    ['Languages', 'English, Russian, Armenian'],
    ['Inside', 'Countdown, story, château, travel, dress code, dinner choice'],
    ['Type', 'Flourished script with a book serif'],
  ],
  alt: 'Screen recording of the garden wedding invitation concept',
  note: 'it draws itself\nas you watch',
  story: {
    title: 'An invitation that grows as you watch',
    paragraphs: [
      'The first screen is almost empty: a sage green wall with a faint painted garden. Then pale lines appear, two columns rise, an arch closes over them and climbing roses find their way up, until the names of David and Maria stand inside a finished drawing.',
      'The rest of the floral wedding invitation keeps that lightness. Cream pages alternate with green ones. Photographs sit under thin arches that repeat the shape of the cover, and a sprig of leaves marks the pause between chapters.',
      'It is a design for a couple who like old engravings and botanical books more than glitter. The script carries the feeling, and the body text stays calm enough to read on a small screen.',
    ],
  },
  card: { note: 'an autumn\nin Normandy', names: 'David & Maria', caption: 'the place it was drawn for' },
  palette: {
    title: 'Sage, olive and old gold',
    text: 'Quiet colours from old engravings, so that the photographs and the names are seen first.',
    colors: ['Olive', 'Sage', 'Old gold', 'Cream'],
  },
  guests: { title: 'From the arch to the reply', note: 'the arch closes around their names' },
  captions: [
    'The arch, drawn around two names',
    'Save the date, with a first portrait',
    'The story in three short vows',
    'The château and how to get there',
    'Dress code with a palette for guests',
    'Each guest answers by name',
  ],
  suits: {
    title: 'Who a garden wedding invitation suits',
    paragraphs: [
      'It suits a ceremony outdoors, an orangery, an old park or a house with a courtyard, in any season when green is part of the day. The arch can borrow the columns of your venue, and the roses can become the flowers you have chosen for the tables.',
      'The colours are quiet on purpose. Against sage and cream, your photographs and your names are what the eye finds first. If you have no engagement photographs yet, drawings can stand in the arches until you do.',
    ],
  },
  last: 'the last screen',
  yours: 'Would you like a garden of your own? This folder starts with your names.',
} satisfies StoryText;
