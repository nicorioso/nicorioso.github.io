import type { APIRoute } from 'astro';
import { projects } from '../data/site';
import { DEFAULT_LANG, LANGS, path } from '../i18n';

/** Generado aquí para no añadir una dependencia por cuatro direcciones. */
export const GET: APIRoute = ({ site }) => {
  const routes = ['', ...projects.flatMap((p) => (p.slug && !p.draft ? [`projects/${p.slug}/`] : []))];
  const url = (lang: (typeof LANGS)[number], route: string) => new URL(path(lang, route), site).href;
  const entries = routes.flatMap((route) => {
    const alternates = [...LANGS.map((l) => [l, l] as const), ['x-default', DEFAULT_LANG] as const]
      .map(([hreflang, l]) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${url(l, route)}"/>`)
      .join('');
    return LANGS.map((lang) => `<url><loc>${url(lang, route)}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
