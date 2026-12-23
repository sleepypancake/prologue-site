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
  footer: { service: string; armenian: string; planners: string; studio: string; stories: string; prices: string };
  /** Шапка внутренних страниц нового дизайна. */
  menu: { stories: string; ready: string; prices: string; write: string };
  store: string;
  videoToggle: string;
  notFound: { title: string; text: string; home: string; note: string; folder: string };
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

type Four<T> = [T, T, T, T];
type Six<T> = [T, T, T, T, T, T];

export interface WebsiteText {
  meta: Meta;
  crumb: string;
  hero: { title: string; lead: string; cta: string; prices: string; note: string; alt: string; stamp: string; invented: string };
  /** Шесть частей приглашения: обложка, день, место, дресс-код, пожелания, ответ. */
  guests: {
    title: string;
    items: Six<Pair>;
    coverAlt: string;
    day: { title: string; rows: Four<Pair> };
    mapAlt: string;
    wish: string;
    reply: { title: string; rows: Three<string>; yes: string; no: string };
    source: string;
  };
  studio: { title: string; text: string; link: string; alt: string; caption: string; note: string };
  steps: { title: string; items: Six<Pair>; start: string };
  ways: { title: string; link: string };
  questions: { title: string; note: string; alt: string; calendar: Pair; items: Six<Pair> };
  contact: { title: string; paragraphs: string[] };
}

export interface ArmenianText {
  meta: Meta;
  crumb: string;
  hero: { title: string; lead: string; cta: string };
  /** Открытки: куда летит и что на штемпеле. Сами тексты — на трёх языках на всех страницах. */
  cards: Three<Pair>;
  /** Города по нити: Глендейл, Москва, Лион, Ереван. */
  guests: { title: string; paragraphs: string[]; cities: Four<Pair>; note: string };
  screens: { title: string; items: Four<Pair>; source: string };
  questions: { title: string; note: string; read: string; tap: string; alt: string; items: Four<Pair> };
  contact: { title: string; paragraphs: string[] };
}

export interface PlannersText {
  meta: Meta;
  crumb: string;
  hero: { title: string; lead: string; cta: string };
  /** Семь строк списка: кто, сколько, пометка. Галочки одинаковы на всех языках. */
  list: { title: string; rows: [name: string, count: string, note: string][]; example: string };
  job: { title: string; paragraphs: string[]; notes: Three<string> };
  studio: { title: string; text: string; link: string; alt: string; caption: string; note: string };
  six: { title: string; items: Six<Pair> };
  four: { title: string; items: Four<Pair> };
  questions: Four<Pair>;
  contact: { title: string; paragraphs: string[] };
}

export interface StudioText {
  meta: Meta;
  crumb: string;
  hero: { title: string; lead: string; cta: string; prices: string };
  /** `caption` продолжает число секунд. */
  film: { label: string; caption: string; jump: string; chapters: Six<string> };
  overview: { title: string; text: string; alt: string; note: string };
  /** Четыре семьи на нити: отправлено, не отправлено, ответили, ответили. */
  links: { title: string; text: string; alt: string; families: Four<Pair> };
  reply: { title: string; paragraphs: string[]; guestAlt: string; formAlt: string; source: string; note: string };
  numbers: { title: string; text: string; alt: string; note: string };
  kitchen: { title: string; text: string; alt: string; bill: { title: string; rows: Four<Pair>; thanks: string } };
  couples: { number: string; kind: string; title: string; text: string; link: string };
  planners: { number: string; kind: string; title: string; text: string; link: string };
  questions: { title: string; note: string; album: string; called: string; alt: string; families: Three<Pair>; items: Six<Pair> };
  contact: { title: string; paragraphs: string[] };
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
  /** «Отправляя, вы даёте», ссылка на согласие, ссылка на страницу о данных. */
  agree: [by: string, consent: string, privacy: string];
  failed: string;
  must: string;
  quick: string;
  /** Карточка агентства: своя форма на странице организаторов. */
  partner: { kind: string; studio: string; city: string; are: string; kinds: [string, string, string, string, string]; season: string; seasons: Three<string>; mail: string; note: string; send: string; thanks: string; next: string };
  sent: { stamp: string; to: string; from: string; date: string; you: string; later: string; thanks: string; reply: string; fix: string; steps: Three<string>; order: Three<string>; stories: string };
}

export interface DocumentText {
  meta: Meta;
  crumb: string;
  title: string;
  lead: string;
  /** Вопрос под листом, рядом ссылка на форму. */
  end: string;
  /** Пустая заметка: место остаётся чистым. */
  sections: [title: string, paragraphs: string[], note: string][];
}

/** Данные, согласие, условия. В `index.ts` каждый документ становится своей страницей. */
export interface DocumentsText {
  shared: { updated: string; plain: string };
  privacy: DocumentText;
  consent: DocumentText;
  terms: DocumentText;
}

export interface SiteText {
  common: CommonText;
  letter: LetterText;
  home: HomeText;
  prices: PricesText;
  garden: GardenShared;
  'ready-to-wear': StoreText;
  'wedding-website': WebsiteText;
  'armenian-wedding': ArmenianText;
  'for-planners': PlannersText;
  'prologue-studio': StudioText;
  documents: DocumentsText['shared'];
  privacy: DocumentText;
  consent: DocumentText;
  terms: DocumentText;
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
