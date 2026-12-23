import type { GardenText } from '../types';

export const gardenCollection = {
  meta: {
    title: 'Garden Wedding Invitation Website — Prologue Invites',
    description: 'The Garden collection of wedding invitation websites: a garden behind misted glass that guests wipe clean, RSVP, a photo gallery and a dashboard for the couple.',
  },
  crumb: 'The Garden Collection',
  title: 'The Garden Collection',
  intro: 'A garden behind misted glass, in three moods. A guest wipes the glass with a finger, and the invitation opens.',
  wideAlt: 'The Garden Dusk wedding invitation on a computer screen',
  phoneAlt: 'Screen recording of the Garden Dusk wedding invitation on a phone',
  story: {
    title: 'A garden you have to wipe clean',
    paragraphs: [
      'The invitation opens on a pane of misted glass with a garden behind it. A guest wipes the glass with a finger or a mouse, flowers show through the clearing, drops run down and the fog slowly comes back. The first letters of the names, the date and one button wait on the glass.',
      'Below the glass the page is a quiet garden at dusk: the invitation by name, the venue on a map drawn over ferns, the day in four lines of dotted type, the dress code in swatches of silk and the reply, family by family. Every section sits in a window of its own, as if the garden were seen through the glass.',
    ],
  },
  palette: { title: 'Shades of dusk', colors: ['Plum', 'Rose', 'Olive', 'Champagne'] },
  captions: [
    'The glass, wiped clean with a finger',
    'The invitation, by name',
    'The venue on a map drawn over ferns',
    'The day in four lines',
    'The dress code in swatches of silk',
    'The reply, family by family, with transfer and a song',
  ],
  photos: {
    title: 'Wedding photos, guests’ too',
    text: 'After the wedding the invitation turns into an album. You build the albums: the ceremony, the dinner, the garden. Guests browse them on the same site and add photos of their own.',
    points: [
      'every album is open, by invitation link or with a password',
      'nothing appears until you approve it',
      'you can download the originals',
    ],
    alt: 'Screen recording of the wedding photo gallery on a phone',
  },
  studio: {
    title: 'A dashboard behind the invitation',
    text: 'We fill in the names, the places and the plan of the day. After that you change words and photographs yourselves, in Prologue Studio. Every family has a link of its own, and the replies gather in one place.',
  },
  contact: {
    title: 'Dreaming of a garden?',
    paragraphs: [
      'It suits a wedding outdoors or among greenery: a courtyard, a house with a terrace, a restaurant under old trees.',
      'Tell us your names, the date and the place, and we will show you which mood suits your day.',
    ],
  },
} satisfies GardenText;
