/** Карта сайта: все опубликованные страницы и их языковые версии. */
import type { APIRoute } from 'astro';
import { builtLangs, href, pageIds, type Lang, type PageId } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const absolute = (lang: Lang, page: PageId) => new URL(href(lang, page), site).href;
  const link = (hreflang: string, url: string) =>
    `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${url}"/>`;

  const urls = pageIds.flatMap((page) =>
    builtLangs.map((lang) =>
      [
        '  <url>',
        `    <loc>${absolute(lang, page)}</loc>`,
        ...builtLangs.map((other) => link(other, absolute(other, page))),
        link('x-default', absolute('en', page)),
        '  </url>',
      ].join('\n'),
    ),
  );

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
