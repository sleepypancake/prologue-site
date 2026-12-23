import type { StoryText } from '../types';

export const normandyGallery = {
  meta: {
    title: 'Vintage Wedding Invitation in Gilded Frames — Prologue Invites',
    description: 'A concept vintage wedding invitation website: hanging lanterns, gilded frames, green and wine-red walls, a story in three chapters and RSVP online.',
  },
  title: 'Portraits by lantern light',
  intro: 'The same château wedding, told as a private collection.',
  facts: [
    ['Languages', 'English, Russian, Armenian'],
    ['Inside', 'Three chapters, venue, travel, dress code, reply card'],
    ['Type', 'Calligraphic script with an engraved serif'],
  ],
  alt: 'Screen recording of the vintage gallery wedding invitation concept',
  note: 'two lanterns\nlight up first',
  story: {
    title: 'Walking through a house before the party',
    paragraphs: [
      'The page opens in the dark. Two lanterns catch light, an oval frame comes out of the shadow and the names appear inside it, with the date on a small plaque below, the way a painting is labelled in a museum.',
      'As the guest scrolls, each chapter of the couple’s story hangs on its own cord: a square frame, a round one, an oval one, each with a numbered card. The wall turns from deep green to wine red when the story moves to the château.',
      'This vintage wedding invitation suits an autumn evening, candlelight, velvet and three days under one old roof. It asks for good portraits, and gives them room to be looked at.',
    ],
  },
  card: { note: 'the same day,\nanother light', names: 'David & Maria', caption: 'the portrait in the oval frame' },
  palette: {
    title: 'Forest green and wine',
    text: 'Gilt, dark walls and wine: the colours of an evening by candlelight.',
    colors: ['Gilded gold', 'Forest green', 'Wine', 'Ivory'],
  },
  guests: { title: 'Room by room', note: 'here the wall turns wine red' },
  captions: [
    'Lanterns and the first frame',
    'Save the date and chapter one',
    'Chapter three, in an oval frame',
    'The château on a wine-red wall',
    'Dress code, framed as two studies',
    'The reply card hangs like a picture',
  ],
  suits: {
    title: 'Who a vintage wedding invitation suits',
    paragraphs: [
      'Think of a manor, a library, a restaurant with dark walls or a winter evening by candlelight. The more your celebration leans on atmosphere, the better this format carries it, and the dress code reads as part of the same picture.',
      'Gilded frames are only one vocabulary. The same idea of a private collection can hold family photographs from earlier generations, postcards from the cities you have lived in or drawings of the places where you met.',
    ],
  },
  last: 'the couple by the steps',
  yours: 'What would hang on your walls? This folder starts with your names.',
} satisfies StoryText;
