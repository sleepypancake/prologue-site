/** Разметка schema.org для поиска. Всё берётся из тех же текстов, что видит посетитель. */
import { content } from './content';
import { href, type Lang, type PageId } from './i18n';
import { isGarden, isProject, project } from './projects';
import { contacts, prices, videosRecorded } from './site';

/** «ARMENIAN WEDDING» в крошках на экране — «Armenian wedding» в результатах поиска. */
const sentence = (text: string, lang: Lang): string =>
  text === text.toLocaleUpperCase(lang) ? text.charAt(0) + text.slice(1).toLocaleLowerCase(lang) : text;

/** Картинка для ссылки в мессенджерах и соцсетях, 1200×630. Новая картинка — новый номер: старую мессенджеры помнят по имени. */
export const linkImage = (page: PageId): string => `/og/${isProject(page) ? project(page).key : 'home'}-2.jpg`;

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

  if (page === 'home' || page === 'wedding-website' || page === 'armenian-wedding' || page === 'for-planners' || page === 'prologue-studio') {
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
        priceSpecification: { '@type': 'PriceSpecification', minPrice: page === 'home' || page === 'prologue-studio' ? prices[0] : prices[1], priceCurrency: 'USD' },
      },
    });
  }

  if (page === 'prices') {
    graph.push({
      '@type': 'Service',
      name,
      description: meta.description,
      url,
      inLanguage: lang,
      serviceType: 'Wedding invitation website design',
      areaServed: 'Worldwide',
      provider: organization,
      offers: content[lang].prices.offers.map((offer, index) => ({
        '@type': 'Offer',
        name: offer.name,
        description: offer.lead,
        price: prices[index],
        priceCurrency: 'USD',
      })),
    });
  }

  if (page === 'ready-to-wear') {
    graph.push({
      '@type': 'Service',
      name,
      description: meta.description,
      url,
      inLanguage: lang,
      serviceType: 'Ready to wear wedding invitation website',
      areaServed: 'Worldwide',
      provider: organization,
      offers: content[lang]['ready-to-wear'].goods.map(({ line }, index) => ({
        '@type': 'Offer',
        name: `Garden ${['Dusk', 'Mist', 'Night'][index]}`,
        description: line,
        price: prices[0],
        priceCurrency: 'USD',
      })),
    });
  }

  if (page !== 'home') {
    const trail: [string, PageId][] = [[sentence(common.home, lang), 'home']];
    if (isGarden(page)) trail.push([content[lang]['ready-to-wear'].crumb, 'ready-to-wear'], [common.names[project(page).key], page]);
    else if (isProject(page)) trail.push([sentence(common.nav.work, lang), 'work'], [common.names[project(page).key], page]);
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
      contentUrl: absolute(`/video/${project(page).video[lang]}.mp4`),
      uploadDate: videosRecorded,
      duration: `PT${project(page).seconds}S`,
      inLanguage: lang,
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
