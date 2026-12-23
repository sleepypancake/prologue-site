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
  last: { page: string; title: string; text: string };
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
  contact: { title: string; text: string; planners: string; plannersLink: string };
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

/** Общие надписи страниц историй. */
export interface StoriesShared {
  order: string;
  like: string;
  twin: string;
  invented: { demo: string; concept: string };
}

/** Одна история: папка, рассказ, палитра, экраны. */
export interface StoryText {
  meta: Meta;
  title: string;
  intro: string;
  facts: Pair[];
  alt: string;
  /** Только у историй с широкой записью. */
  wideAlt?: string;
  /** Надпись от руки у первого экрана. */
  note: string;
  story: { title: string; paragraphs: string[] };
  card: { note: string; names: string; caption: string };
  palette: { title: string; text: string; colors: [string, string, string, string] };
  guests: { title: string; note: string };
  captions: [string, string, string, string, string, string];
  suits: { title: string; paragraphs: string[] };
  last: string;
  yours: string;
}

export interface WorkText {
  meta: Meta;
  crumb: string;
  title: string;
  lead: string;
  /** Опись: Garden, зима, Нормандия, Севан, ваша. */
  rows: [Row, Row, Row, Row, Row];
  garden: { title: string; text: string; link: string; note: string; alt: string; wideAlt: string };
  winter: { title: string; text: string; link: string };
  normandy: { title: string; text: string; garden: string; gallery: string; note: string };
  sevan: { title: string; text: string; link: string };
  guide: { title: string; paragraphs: string[]; note: string };
  contact: ContactText;
}
type Row = [number: string, name: string, kind: string];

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
  /** Маленькие бирки, пока имён нет: когда «надевать» Dusk, Mist, Night. */
  wear: { label: string; when: Three<string> };
  rail: { title: string; text: string; caption: string };
  /** Dusk, Mist, Night. */
  goods: Three<{ line: string; alt: string }>;
  pick: string;
  open: string;
  next: { title: string; text: string; link: string; free: string; note: string };
  inside: { title: string; yours: string; ours: string; more: string; compare: string; note: string; total: string };
  steps: { title: string; items: Three<[string, string]> };
  questions: { title: string; items: [Pair, Pair, Pair, Pair]; calendar: Pair };
  order: { card: string; title: string; text: string; note: string };
}

/** Письмо-форма: одна на всех страницах, где пара нам пишет. */
export interface LetterText {
  number: string;
  yours: string;
  title: string;
  intro: string;
  hello: string;
  names: Pair;
  place: Pair;
  mail: { label: string; example: string; hint: string; error: string };
  date: { label: string; undecided: string };
  wishes: { label: string; example: string };
  circle: string;
  /** Dusk, Mist, Night, помочь выбрать. */
  design: { title: string; items: [string, string, string, string] };
  /** $100, $250, $1000, пока не знаем. */
  package: { title: string; items: [string, string, string, string] };
  send: string;
  busy: string;
  instagram: string;
  keep: string;
  failed: string;
  must: string;
  quick: string;
  sent: { stamp: string; to: string; from: string; date: string; you: string; later: string; thanks: string; reply: string; fix: string; steps: Three<string>; order: Three<string>; stories: string };
}

export interface SiteText {
  common: CommonText;
  letter: LetterText;
  home: HomeText;
  prices: PricesText;
  garden: GardenShared;
  'ready-to-wear': StoreText;
  'wedding-website': ServiceText;
  'armenian-wedding': ServiceText;
  'for-planners': ServiceText;
  stories: StoriesShared;
  work: WorkText;
  'tsaghkadzor-winter': StoryText;
  'garden-collection': GardenText;
  'garden-mist': GardenText;
  'garden-night': GardenText;
  'lake-sevan': StoryText;
  'normandy-garden': StoryText;
  'normandy-gallery': StoryText;
}
