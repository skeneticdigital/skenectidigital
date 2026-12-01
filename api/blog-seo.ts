import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { getBlogBySlug } from './_lib/db.ts';

const SITE_URL = 'https://skeneticdigital.com';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const url = new URL(req.url || '/', 'http://localhost');
  const slug = (url.searchParams.get('slug') || '').replace(/^\/+|\/+$/g, '');

  const distIndexPath = path.resolve(process.cwd(), 'dist', 'index.html');
  const rootIndexPath = path.resolve(process.cwd(), 'index.html');
  const htmlPath = fs.existsSync(distIndexPath) ? distIndexPath : rootIndexPath;
  let html = fs.existsSync(htmlPath)
    ? fs.readFileSync(htmlPath, 'utf8')
    : '<!doctype html><html><head><title>Skenetic Digital</title></head><body><div id="root"></div></body></html>';

  try {
    if (slug) {
      const blog = await getBlogBySlug(slug, false);
      if (blog) {
        const title = escapeHtml(blog.meta_title || `${blog.title} | Skenetic Digital Blog`);
        const description = escapeHtml(blog.meta_description || blog.excerpt || blog.title);
        const canonical = `${SITE_URL}/blogs/${encodeURIComponent(blog.slug)}/`;
        const image = blog.cover_image
          ? blog.cover_image.startsWith('http')
            ? blog.cover_image
            : `${SITE_URL}${blog.cover_image}`
          : `${SITE_URL}/skenetic_logo.png`;

        const articleSchema = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: blog.title,
          description: blog.meta_description || blog.excerpt,
          image,
          author: {
            '@type': 'Organization',
            name: blog.author || 'Skenetic Digital',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Skenetic Digital',
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/skenetic_logo.png`,
            },
          },
          datePublished: blog.published_at || blog.created_at,
          dateModified: blog.updated_at || blog.published_at || blog.created_at,
          mainEntityOfPage: canonical,
          keywords: [blog.focus_keyword, blog.keywords].filter(Boolean).join(', '),
        };

        const breadcrumbSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs/` },
            { '@type': 'ListItem', position: 3, name: blog.title, item: canonical },
          ],
        };

        const seoTags = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${escapeHtml([blog.focus_keyword, blog.keywords].filter(Boolean).join(', '))}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`;

        html = html
          .replace(/<title>[\s\S]*?<\/title>/i, '')
          .replace(/<meta name="description"[^>]*>/i, '')
          .replace(/<link rel="canonical"[^>]*>/i, '')
          .replace('</head>', `${seoTags}\n  </head>`)
          .replace(
            '<div id="root"></div>',
            `<div id="root"></div><noscript><article><h1>${escapeHtml(blog.title)}</h1><p>${description}</p>${blog.content}</article></noscript>`
          );
      }
    }
  } catch (err) {
    console.warn('[blog-seo] fallback to default html:', err);
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  res.end(html);
}
