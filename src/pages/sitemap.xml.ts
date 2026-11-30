import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllPosts } from '../lib/wordpress';

const staticRoutes = [
  '',
  'platform/',
  'products/',
  'products/pos/',
  'products/wpdash/',
  'solutions/',
  'solutions/retail/',
  'solutions/food-and-beverage/',
  'solutions/multi-outlet/',
  'resources/',
  'blog/',
  'docs/',
  'docs/pos/',
  'company/about/',
  'company/contact/',
  'legal/privacy/',
  'legal/terms/',
];

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.href.replace(/\/$/, '') : 'https://velto.id';
  const posts = await getAllPosts();
  const docs = await getCollection('docsPos');

  const urls: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [
    ...staticRoutes.map((route) => ({
      loc: `${baseUrl}/${route}`,
      changefreq: route === '' ? 'weekly' : 'monthly',
      priority: route === '' ? '1.0' : route.startsWith('products/') ? '0.9' : '0.8',
    })),
    ...docs.map((doc) => ({
      loc: `${baseUrl}/docs/pos/${doc.id}/`,
      lastmod: doc.data.updated,
      changefreq: 'monthly',
      priority: '0.7',
    })),
    ...posts.map((post) => ({
      loc: `${baseUrl}/blog/${post.slug}/`,
      lastmod: post.modified || post.date,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString()}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
