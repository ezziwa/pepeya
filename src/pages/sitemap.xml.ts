import type { APIRoute } from 'astro';
import { site } from '../config';

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/privacy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(
      (page) =>
        `  <url><loc>${site.url}${page.path}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>${page.priority}</priority></url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
