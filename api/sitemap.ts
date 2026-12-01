import type { IncomingMessage, ServerResponse } from 'node:http';
import { listBlogs } from './_lib/db.ts';

const SITE_URL = 'https://skeneticdigital.com';

const STATIC_PAGES = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/about-us-3/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/services/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/website-development/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/android-app-development/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/software-development/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/website-maintenance/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/seo/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/social-media-ads/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/social-media-management/', priority: '0.9', changefreq: 'monthly' },
  { loc: '/crm-services/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/retail-pos/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/careers/internship/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/blogs/', priority: '0.9', changefreq: 'daily' },
  { loc: '/contact-us/', priority: '0.9', changefreq: 'monthly' },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default async function handler(_req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const { blogs } = await listBlogs({ publishedOnly: true, limit: 500 });
    const today = new Date().toISOString().split('T')[0];

    const staticEntries = STATIC_PAGES.map(
      (p) => `  <url>
    <loc>${SITE_URL}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    );

    const blogEntries = blogs.map((b) => {
      const lastmod = (b.updated_at || b.published_at || today).split('T')[0];
      return `  <url>
    <loc>${SITE_URL}/blogs/${escapeXml(b.slug)}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...blogEntries].join('\n')}
</urlset>`;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(xml);
  } catch {
    res.statusCode = 500;
    res.end('Failed to generate sitemap');
  }
}
