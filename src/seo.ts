/** Разметка schema.org для поиска. Всё берётся из тех же текстов, что видит посетитель. */
import { content } from './content';
import { href, type Lang, type PageId } from './i18n';
import { projects, type ProjectId } from './projects';
import { contacts, priceFrom, videosRecorded } from './site';

const isProject = (page: PageId): page is ProjectId => page in projects;

/** «ARMENIAN WEDDING» в крошках на экране — «Armenian wedding» в результатах поиска. */
const sentence = (text: string, lang: Lang): string =>
  text.charAt(0) + text.slice(1).toLocaleLowerCase(lang);

/** Картинка для ссылки в мессенджерах и соцсетях, 1200×630. */
export const linkImage = (page: PageId): string => `/og/${isProject(page) ? projects[page].key : 'home'}.jpg`;

export function structuredData(lang: Lang, page: PageId, site: URL) {
  const { common } = content[lang];
  const { meta } = content[lang][page];
  const absolute = (path: string): string => new URL(path, site).href;
  const url = absolute(href(lang, page));
  const organization = { '@id': absolute('/#organization') };
  const name = meta.title.split(' — ')[0];

  const graph: object[] = [
    {
      '@type': 'Organization',
      ...organization,
      name: 'Prologue Invites',
      url: absolute('/'),
      sameAs: Object.values(contacts).filter((link) => link !== null),
    },
  ];

  if (page === 'home' || page === 'wedding-website' || page === 'armenian-wedding' || page === 'for-planners') {
    graph.push({
      '@type': 'Service',
      name,
      description: meta.description,
      url,
      inLanguage: lang,
      serviceType: 'Wedding invitation website design',
      areaServed: 'Worldwide',
      provider: organization,
      offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: priceFrom, priceCurrency: 'USD' },
      },
    });
  }

  if (page !== 'home') {
    const trail: [string, PageId][] = [[sentence(common.home, lang), 'home']];
    if (isProject(page)) trail.push([sentence(common.nav.work, lang), 'work'], [common.names[projects[page].key], page]);
    else if (page === 'work') trail.push([sentence(common.nav.work, lang), page]);
    else trail.push([sentence(content[lang][page].crumb, lang), page]);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([label, id], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: label,
        item: absolute(href(lang, id)),
      })),
    });
  }

  if (isProject(page)) {
    graph.push({
      '@type': 'VideoObject',
      name,
      description: meta.description,
      thumbnailUrl: absolute(linkImage(page)),
      contentUrl: absolute(`/video/${projects[page].video}.mp4`),
      uploadDate: videosRecorded,
      duration: 'PT15S',
      inLanguage: lang,
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
