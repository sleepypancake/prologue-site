import type { ProjectText } from '../types';

export const gardenMist = {
  meta: {
    title: 'Garden Mist Wedding Invitation Website — Prologue Invites',
    description:
      'Garden Mist: a wedding invitation website with pale green glass and a garden in morning fog. Guests wipe the glass, then find the map, the day and the reply.',
  },
  crumb: 'GARDEN MIST',
  issue: 'ISSUE №04 · THE GARDEN COLLECTION · MIST',
  title: 'Garden',
  titleAccent: 'Mist',
  intro: 'The same garden behind glass in the morning fog. Pale green glass, soft light and dark green type.',
  videoCaption: 'SCREEN RECORDING · GARDEN MIST · CONCEPT',
  videoAlt: 'Screen recording of the Garden Mist wedding invitation on a phone',
  story: {
    kicker: 'THE IDEA',
    title: 'A garden in the morning fog',
    paragraphs: [
      'Garden Mist is the lightest of the three moods. The invitation opens on a pane of pale green glass with the garden blurred behind it. A guest wipes the glass with a finger or a mouse, peonies and wisteria show through the clearing, drops run down and the fog slowly comes back.',
      'Below the glass the sections are pale arches of frosted glass on a soft green field: the invitation by name, the venue on a map, the day in four lines, the dress code in swatches and the reply, family by family. The type is dark green, so every line stays easy to read in daylight.',
      'Ani and David are a couple we invented. Mist has the same sections and the same features as Dusk and Night: only the light changes.',
    ],
  },
  facts: [
    { label: 'Languages', value: 'English · Russian · Armenian' },
    { label: 'Inside', value: 'Glass · invitation · map · schedule · dress code · reply · photos' },
    { label: 'Type', value: 'A calligraphic script, a dotted clock and a quiet monospace' },
  ],
  palette: { kicker: 'THE PALETTE', title: 'Shades of morning fog', colors: ['Fog', 'Moss', 'Caramel', 'Rose'] },
  pages: {
    kicker: 'THE PAGES',
    title: 'What wedding guests see in the invitation',
    captions: [
      'The glass, wiped clean with a finger',
      'The invitation, by name',
      'The venue on a hand-drawn map',
      'The day in four lines',
      'The dress code in swatches of silk',
      'The reply, family by family, with transfer and a song',
    ],
  },
  desktop: {
    kicker: 'ON A COMPUTER',
    title: 'The same glass, wiped with a mouse',
    alt: 'The Garden Mist wedding invitation on a computer screen',
  },
  photos: {
    kicker: 'THE PHOTO GALLERY',
    title: 'Wedding photos in the same light',
    paragraphs: [
      'After the wedding the invitation turns into an album in the same pale green: albums with their own access, a grid, a full-screen view. Guests add their own photos too, and each one waits until the couple approves it.',
    ],
    points: [
      'Albums open to everyone, by invitation link or with a password',
      'Guests upload JPEG, PNG or WebP, up to 20 MB each',
      'The couple can download the originals',
    ],
    caption: 'SCREENSHOT · PLACEHOLDERS INSTEAD OF PHOTOS',
    alt: 'The wedding photo gallery in Garden Mist on a phone',
  },
  notes: {
    title: 'Who Garden Mist suits',
    paragraphs: [
      'A morning ceremony, a lunch in the garden, a wedding in spring or early summer: anywhere the light is soft and the day is open. The pale glass keeps the page airy, so the flowers and the names do the talking.',
      'Mist has the same sections and the same features as Dusk and Night, so you choose by the light you imagine, not by what the invitation can do. The full list, with the photo gallery and the dashboard for the couple, is on the collection page.',
      'This is a concept: the couple, the date and the venue are examples. In your invitation the names, the places and the photographs are yours.',
    ],
  },
  next: 'MORE ISSUES',
  contact: {
    title: 'Dreaming of a garden in the fog?',
    text: 'Tell us your names, the date and the place, and we will show you which mood suits your day.',
  },
} satisfies ProjectText;
