/** Тексты сайта. Каждый язык обязан заполнить всё, иначе проверка типов уронит сборку. */
export interface Meta {
  title: string;
  description: string;
}

export interface CommonText {
  home: string;
  nav: { work: string; service: string; armenian: string; planners: string; enquire: string };
  navLabel: string;
  crumbsLabel: string;
  languagesLabel: string;
  channels: { instagram: string; whatsapp: string; telegram: string };
  /** Подвал нового дизайна. */
  footer: { service: string; armenian: string; planners: string; stories: string; prices: string };
  /** Шапка внутренних страниц нового дизайна. */
  menu: { stories: string; ready: string; prices: string; write: string };
  store: string;
  videoToggle: string;
  notFound: { title: string; text: string; home: string };
  demo: string;
  concept: string;
  readStory: string;
  issue: string;
  names: { sevan: string; garden: string; gallery: string; mountain: string; dusk: string; mist: string; night: string };
}

export interface Issue {
  issue: string;
  title: string;
  text: string;
  link: string;
}

export interface Step {
  number: string;
  title: string;
  text: string;
}

export interface Question {
  question: string;
  answer: string;
}

export interface ContactText {
  title: string;
  text: string;
}

/** Папка с историей на главной. */
export interface FolderText {
  tab: string;
  title: string;
  text: string;
  link: string;
}

/** Главная. `\n` в строках — перенос, как в макете. */
export interface HomeText {
  meta: Meta;
  cover: { service: string; tagline: string; note: string; lead: string; contents: [string, string][] };
  letter: { part: string; big: string; lines: string; text: string; end: string; note: string };
  photos: { note: string; winter: string; couple: string; place: string; coupleAlt: string; placeAlt: string };
  ready: {
    part: string;
    deck: string;
    moods: [ReadyMood, ReadyMood, ReadyMood];
    tag: string;
    title: string;
    text: string;
    link: string;
    note: string;
    small: string;
  };
  stories: {
    part: string;
    deck: string;
    labels: { concept: string; concepts: string; demo: string; next: string; empty: string };
    winter: FolderText & { note: string; mapAlt: string; storyAlt: string; passAlt: string };
    normandy: FolderText & { garden: string; gallery: string; note: string; gardenAlt: string; galleryAlt: string; photoAlt: string };
    sevan: FolderText & { note: string; alts: [string, string, string] };
    yours: { tab: string; title: string; link: string };
  };
  process: {
    part: string;
    deck: string;
    steps: [Step, Step, Step, Step, Step, Step];
    place: string;
    palette: { title: string; text: string; colors: [string, string, string] };
    calm: string;
    replies: { alt: string; caption: string; note: string };
  };
  prices: { title: string; line: string; link: string };
  last: { page: string; rows: [string, string][]; title: string; text: string; cta: string };
}

export interface ReadyMood {
  name: string;
  line: string;
  alt: string;
}

export interface Offer {
  name: string;
  price: string;
  lead: string;
  items: string[];
  link: string;
}

type Three<T> = [T, T, T];
type Pair = [string, string];

export interface PricesText {
  meta: Meta;
  crumb: string;
  title: string;
  lead: string;
  offers: Three<Offer>;
  /** Надпись на вкладке третьей папки. */
  folder: string;
  /** Сравнение пакетов. Пустая ячейка — «не входит». */
  table: { title: string; heads: Three<[price: string, note: string]>; rows: { name: string; cells: Three<string> }[]; none: string };
  paper: { title: string; text: string; note: string; card: string; caption: string; alt: string };
  questions: [question: string, answer: string][];
  contact: { title: string; text: string; cta: string; planners: string; plannersLink: string };
}

export type Screen =
  | 'sevan-1'
  | 'sevan-2'
  | 'sevan-3'
  | 'sevan-4'
  | 'sevan-5'
  | 'sevan-6';

export interface ServiceText {
  meta: Meta;
  crumb: string;
  hero: { title: string; deck: string; lead: string; cta: string; coverAlt: string };
  facts: { value: string; label: string }[];
  story?: { kicker: string; title: string; paragraphs: string[] };
  features: { kicker: string; title: string; items: { title: string; text: string; screen?: Screen }[]; note?: string };
  studio?: { kicker: string; title: string; text: string; alt: string };
  steps?: { kicker: string; title: string; items: Step[]; note: string };
  price: { kicker: string; value: string; text: string; store: string };
  questions: { kicker: string; items: Question[] };
  works: { kicker: string; title: string };
  contact: ContactText;
}

export interface ProjectText {
  meta: Meta;
  crumb: string;
  issue: string;
  title: string;
  titleAccent: string;
  intro: string;
  videoCaption: string;
  videoAlt: string;
  story: { kicker: string; title: string; paragraphs: string[] };
  facts: { label: string; value: string }[];
  palette: { kicker: string; title: string; colors: [string, string, string, string] };
  pages: { kicker: string; title: string; captions: [string, string, string, string, string, string] };
  notes: { title: string; paragraphs: string[] };
  /** Только у проектов с широкой записью. */
  desktop?: { kicker: string; title: string; alt: string };
  next: string;
  contact: ContactText;
}

export interface WorkCard {
  title: string;
  text: string;
  alt: string;
}

export interface WorkText {
  meta: Meta;
  crumb: string;
  title: string;
  deck: string;
  lead: string;
  winter: WorkCard & { issue: string; wideAlt: string };
  garden: WorkCard & { issue: string; wideAlt: string };
  sevan: WorkCard & { issue: string };
  normandy: { issue: string; title: string; garden: WorkCard; gallery: WorkCard };
  guide: { title: string; paragraphs: string[] };
  yours: { issue: string; title: string; text: string; cta: string };
  contact: ContactText;
}

/** Общие надписи страниц Garden: коллекция, Mist и Night. */
export interface GardenShared {
  kicker: string;
  price: string;
  choose: string;
  back: string;
  concept: string;
  wipe: string;
  moods: { title: string; text: string; others: string; note: string; open: string; here: string; items: Record<'dusk' | 'mist' | 'night', ReadyMood> };
  invented: string;
  guests: { title: string; text: string; note: string };
  /** Пометка у галереи и кабинета: входят в $100. */
  included: string;
  placeholders: string;
  theirs: string;
  replies: { alt: string; caption: string };
  write: string;
  prices: string;
}

export interface GardenText {
  meta: Meta;
  crumb: string;
  title: string;
  intro: string;
  wideAlt: string;
  phoneAlt: string;
  story: { title: string; paragraphs: string[] };
  palette: { title: string; colors: [string, string, string, string] };
  captions: [string, string, string, string, string, string];
  photos?: { title: string; text: string; points: string[]; alt: string };
  studio?: { title: string; text: string };
  contact: { title: string; paragraphs: string[] };
}

export interface StoreText {
  meta: Meta;
  crumb: string;
  kicker: string;
  title: string;
  lead: string;
  price: string;
  see: string;
  /** Большая бирка: имена с неё переходят на бирки ниже, никуда не отправляются. */
  tag: { label: string; placeholder: string; rows: Three<[string, string]>; note: string };
  demo: string;
  rail: { title: string; text: string; caption: string };
  /** Dusk, Mist, Night. */
  goods: Three<{ line: string; alt: string }>;
  pick: string;
  open: string;
  next: { title: string; text: string; link: string; free: string; note: string };
  inside: { title: string; yours: string; ours: string; more: string; compare: string; note: string; total: string };
  steps: { title: string; items: Three<[string, string]> };
  questions: { title: string; items: [Pair, Pair, Pair, Pair]; calendar: Pair };
  order: { card: string; title: string; text: string; rows: Three<[string, string]>; write: string; note: string };
}

export interface SiteText {
  common: CommonText;
  home: HomeText;
  prices: PricesText;
  garden: GardenShared;
  'ready-to-wear': StoreText;
  'wedding-website': ServiceText;
  'armenian-wedding': ServiceText;
  'for-planners': ServiceText;
  work: WorkText;
  'tsaghkadzor-winter': ProjectText;
  'garden-collection': GardenText;
  'garden-mist': GardenText;
  'garden-night': GardenText;
  'lake-sevan': ProjectText;
  'normandy-garden': ProjectText;
  'normandy-gallery': ProjectText;
}
