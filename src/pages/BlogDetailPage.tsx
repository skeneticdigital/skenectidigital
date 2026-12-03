import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Check,
  ArrowRight,
  Loader2,
  BookOpen,
} from 'lucide-react';
import {
  BlogPost,
  apiFetch,
  estimateReadingTime,
  formatBlogDate,
} from '../utils/blogApi';

interface BlogDetailPageProps {
  slug: string;
  onNavigate: (page: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ slug, onNavigate }) => {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);

    apiFetch(`/api/blogs?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok && data.blog) {
          setBlog(data.blog);
          setRelated(Array.isArray(data.related) ? data.related : []);
          // Increment view count asynchronously
          apiFetch('/api/blogs', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'view', slug }),
          }).catch(() => {});
        } else {
          setNotFound(true);
        }
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  // Inject per-article SEO metadata + Article & Breadcrumb JSON-LD
  useEffect(() => {
    if (!blog) return;
    const siteUrl = 'https://skeneticdigital.com';
    const canonicalUrl = `${siteUrl}/blogs/${blog.slug}/`;
    const metaTitle = blog.meta_title || `${blog.title} | Skenetic Digital Blog`;
    const metaDesc = blog.meta_description || blog.excerpt || blog.title;
    const ogImg = blog.cover_image
      ? blog.cover_image.startsWith('http')
        ? blog.cover_image
        : `${siteUrl}${blog.cover_image}`
      : `${siteUrl}/skenetic_logo.png`;

    document.title = metaTitle;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', metaDesc);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'article');
    setMeta('meta[property="og:title"]', 'property', 'og:title', metaTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', metaDesc);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImg);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metaTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaDesc);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImg);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);

    // Article & Breadcrumb Schema.org JSON-LD
    const existingScript = document.getElementById('blog-article-jsonld');
    if (existingScript) existingScript.remove();

    const ldScript = document.createElement('script');
    ldScript.id = 'blog-article-jsonld';
    ldScript.type = 'application/ld+json';
    ldScript.text = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: blog.title,
        description: metaDesc,
        image: ogImg,
        author: { '@type': 'Organization', name: blog.author || 'Skenetic Digital' },
        publisher: {
          '@type': 'Organization',
          name: 'Skenetic Digital',
          logo: { '@type': 'ImageObject', url: `${siteUrl}/skenetic_logo.png` },
        },
        datePublished: blog.published_at || blog.created_at,
        dateModified: blog.updated_at || blog.published_at || blog.created_at,
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${siteUrl}/blogs/` },
          { '@type': 'ListItem', position: 3, name: blog.title, item: canonicalUrl },
        ],
      },
    ]);
    document.head.appendChild(ldScript);

    return () => {
      document.getElementById('blog-article-jsonld')?.remove();
    };
  }, [blog]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 size={28} className="animate-spin text-blue-600" />
        <p className="text-sm">Loading article...</p>
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display font-bold text-3xl text-slate-900">Article Not Found</h1>
        <p className="mt-2 text-slate-600 text-sm max-w-md">
          The blog article you are looking for may have been moved or unpublished.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('blogs')}
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
        >
          <ArrowLeft size={15} />
          <span>Back to Blogs</span>
        </button>
      </div>
    );
  }

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://skeneticdigital.com/blogs/${blog.slug}/`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="pt-24 lg:pt-28 pb-20 bg-white text-slate-900 min-h-screen">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link & Breadcrumb */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <a
            href="/blogs/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blogs');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft size={16} />
            <span>Back to Blogs</span>
          </a>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
            {blog.category_name || 'General'}
          </span>
        </div>

        {/* Title & Excerpt */}
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-slate-900 leading-tight tracking-tight">
          {blog.title}
        </h1>
        {blog.excerpt && (
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            {blog.excerpt}
          </p>
        )}

        {/* Author, Date, Reading Time */}
        <div className="mt-6 py-4 border-y border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-1.5 font-medium text-slate-800">
              <User size={15} className="text-blue-600" />
              {blog.author || 'Skenetic Digital'}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={15} className="text-blue-600" />
              {formatBlogDate(blog.published_at || blog.created_at)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} className="text-blue-600" />
              {estimateReadingTime(blog.content)}
            </span>
          </div>

          {/* Share Options */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
              <Share2 size={13} /> Share:
            </span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${blog.title} - ${shareUrl}`)}`}
              target="_blank"
              rel="noreferrer noopener"
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-xs font-medium transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noreferrer noopener"
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-xs font-medium transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium transition-colors cursor-pointer"
            >
              {copied ? <Check size={12} className="text-emerald-600" /> : null}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Cover Image */}
        {blog.cover_image && (
          <div className="my-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={blog.cover_image}
              alt={blog.alt_text || blog.title}
              className="w-full max-h-[480px] object-cover"
            />
          </div>
        )}

        {/* Full Article Content */}
        <div
          className="blog-prose mt-8 text-slate-800"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Keywords */}
        {blog.keywords && (
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">Topics:</span>
            {blog.keywords
              .split(',')
              .map((k) => k.trim())
              .filter(Boolean)
              .map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium"
                >
                  {kw}
                </span>
              ))}
          </div>
        )}
      </article>

      {/* RELATED BLOGS */}
      {related.length > 0 && (
        <section className="mt-16 pt-14 border-t border-slate-200 bg-slate-50/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display font-bold text-2xl text-slate-900">
                Related Articles
              </h2>
              <a
                href="/blogs/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blogs');
                }}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
              >
                <span>View All Blogs</span>
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div>
                    <a
                      href={`/blogs/${item.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`blogs/${item.slug}`);
                      }}
                      className="block aspect-[16/10] bg-slate-100 overflow-hidden"
                    >
                      {item.cover_image ? (
                        <img
                          src={item.cover_image}
                          alt={item.alt_text || item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <BookOpen size={28} />
                        </div>
                      )}
                    </a>
                    <div className="p-5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
                        {item.category_name || 'General'}
                      </span>
                      <h3 className="font-display font-bold text-base text-slate-900 line-clamp-2">
                        <a
                          href={`/blogs/${item.slug}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`blogs/${item.slug}`);
                          }}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item.title}
                        </a>
                      </h3>
                    </div>
                  </div>
                  <div className="px-5 pb-4 text-xs text-slate-500 flex items-center justify-between">
                    <span>{formatBlogDate(item.published_at || item.created_at)}</span>
                    <a
                      href={`/blogs/${item.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`blogs/${item.slug}`);
                      }}
                      className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
