import type { ProjectText } from '../types';

export const gardenCollection = {
  meta: {
    title: 'Garden Wedding Invitation Website — Prologue Invites',
    description:
      'The Garden collection of wedding invitation websites: a garden behind misted glass that guests wipe clean, RSVP, a photo gallery and a dashboard for the couple.',
  },
  crumb: 'GARDEN',
  issue: 'ISSUE №04 · THE GARDEN COLLECTION',
  title: 'The Garden',
  titleAccent: 'Collection',
  intro: 'A garden behind misted glass, in three moods. A guest wipes the glass with a finger, and the invitation opens.',
  videoCaption: 'SCREEN RECORDING · GARDEN DUSK · CONCEPT',
  videoAlt: 'Screen recording of the Garden Dusk wedding invitation on a phone',
  story: {
    kicker: 'THE IDEA',
    title: 'A garden you have to wipe clean',
    paragraphs: [
      'The invitation opens on a pane of misted glass with a garden behind it. A guest wipes the glass with a finger or a mouse, flowers show through the clearing, drops run down and the fog slowly comes back. The first letters of the names, the date and one button wait on the glass.',
      'Below the glass the page is a quiet garden at dusk: the invitation by name, the venue on a map drawn over ferns, the day in four lines of dotted type, the dress code in swatches of silk and the reply, family by family. Every section sits in a window of its own, as if the garden were seen through the glass.',
      'Ani and David are a couple we invented. The same garden can be the evening, the morning or the night: only the mood changes, the sections stay the same.',
    ],
  },
  facts: [
    { label: 'Languages', value: 'English · Russian · Armenian' },
    { label: 'Inside', value: 'Glass · invitation · map · schedule · dress code · reply · photos' },
    { label: 'Type', value: 'A calligraphic script, a dotted clock and a quiet monospace' },
  ],
  palette: { kicker: 'THE PALETTE', title: 'Shades of dusk', colors: ['Plum', 'Rose', 'Olive', 'Champagne'] },
  pages: {
    kicker: 'THE PAGES',
    title: 'What wedding guests see in the invitation',
    captions: [
      'The glass, wiped clean with a finger',
      'The invitation, by name',
      'The venue on a map drawn over ferns',
      'The day in four lines',
      'The dress code in swatches of silk',
      'The reply, family by family, with transfer and a song',
    ],
  },
  desktop: {
    kicker: 'ON A COMPUTER',
    title: 'The same glass, wiped with a mouse',
    alt: 'The Garden Dusk wedding invitation on a computer screen',
  },
  moods: {
    kicker: 'THREE MOODS',
    title: 'One garden, three times of day',
    text: 'The collection has three designs with the same sections and the same features. Only the light changes. Open any of them to see it on a phone and on a computer.',
    here: 'ON THIS PAGE',
    open: 'SEE THE DESIGN',
    items: [
      { name: 'Dusk', line: 'Plum glass and rose flowers, a summer evening' },
      { name: 'Mist', line: 'Pale green glass, a garden in the morning fog' },
      { name: 'Night', line: 'Green glass, a garden after dark' },
    ],
  },
  photos: {
    kicker: 'THE PHOTO GALLERY',
    title: 'Wedding photos, guests’ too',
    paragraphs: [
      'After the wedding the invitation turns into an album. The couple builds albums in the dashboard (the ceremony, the dinner, the garden) and guests browse them on the same site: a grid, a full-screen view, a swipe or the arrows.',
      'Every album has its own rules. It can be open to everyone, open only with the personal link from an invitation, or locked with a password.',
      'Guests can add their own photos too. Each one waits until the couple has looked at it, and everyone else sees only the approved ones.',
    ],
    points: [
      'Albums with their own access: open, by invitation link or with a password',
      'Guests upload JPEG, PNG or WebP, up to 20 MB each',
      'Nothing appears until the couple approves it',
      'The couple can download the originals',
    ],
    caption: 'SCREEN RECORDING · PLACEHOLDERS INSTEAD OF PHOTOS',
    alt: 'Screen recording of the wedding photo gallery on a phone',
  },
  studio: {
    kicker: 'FOR THE COUPLE',
    title: 'A dashboard behind the invitation',
    paragraphs: [
      'The words and the photos are not locked into the design. The couple, or the planner, fills in the invitation in Prologue Studio: the names and the greeting, the places with their map links, the events of the day, the dress code, the photographs. It is all written in three languages, and a guest sees their own.',
      'Before anything goes live, the draft opens on the real site through a temporary preview link. One button publishes it, and one takes it down.',
    ],
    points: [
      { title: 'The guest list', text: 'Families and plus ones, a language for each family, import from Excel or CSV.' },
      { title: 'Personal links', text: 'Every family has a link of its own, and the invitation greets them by name.' },
      { title: 'The replies', text: 'Who is coming, who is not and who has not answered yet. If a guest replies by phone, enter the answer yourself. Everything downloads as a table.' },
      { title: 'Your questions', text: 'Transfer, menu, a song to dance to: you choose the questions on the reply form and their order.' },
      { title: 'The photos', text: 'Albums, who can open them and a queue where you approve the guests’ photos.' },
    ],
  },
  notes: {
    title: 'Who the Garden suits',
    paragraphs: [
      'A wedding where guests spend the evening outdoors or among greenery: a garden, a courtyard, a house with a terrace, a restaurant under old trees. The sections stay quiet, so the glass and the flowers do the talking.',
      'Dusk is warm and a little theatrical, made for a ceremony late in the afternoon and a dinner that runs past dark. Mist is light and calm, for a morning or a lunch in the garden. Night is deep and quiet, for an evening that turns into night. You choose by the light you imagine, not by the features.',
      'This is a concept: the couple, the date and the venue are examples. In your invitation the names, the places and the photographs are yours.',
    ],
  },
  next: 'MORE ISSUES',
  contact: {
    title: 'Dreaming of a garden?',
    text: 'Tell us your names, the date and the place, and we will show you which mood suits your day.',
  },
} satisfies ProjectText;
