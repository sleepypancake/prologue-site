/** Тексты главной. Каждый язык обязан заполнить всё, иначе проверка типов уронит сборку. */
export interface HomeText {
  meta: { title: string; description: string };
  header: { issue: string; nav: { label: string; href: string }[]; languages: string; navLabel: string };
  cover: {
    serviceName: string;
    tagline: string;
    lead: string;
    cta: string;
    listTitle: string;
    slides: { label: string; caption: string; alt: string }[];
  };
  manifesto: { first: string; second: string; third: string };
  sevan: Issue & { alt: string };
  normandy: Issue & { gardenAlt: string; galleryAlt: string };
  yours: { issue: string; title: string; cta: string };
  process: { kicker: string; title: string; steps: { number: string; title: string; text: string }[] };
  studio: { kicker: string; title: string; text: string; alt: string };
  price: { kicker: string; value: string; text: string };
  questions: { kicker: string; items: { question: string; answer: string }[] };
  contact: {
    title: string;
    text: string;
    instagram: string;
    whatsapp: string;
    telegram: string;
    store: string;
  };
  video: { toggle: string };
}

export interface Issue {
  issue: string;
  kind: string;
  title: string;
  text: string;
  link: string;
}
