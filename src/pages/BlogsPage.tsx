import React, { useEffect, useState } from 'react';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  SlidersHorizontal,
  BookOpen,
  Loader2,
} from 'lucide-react';
import {
  BlogCategory,
  BlogPost,
  apiFetch,
  estimateReadingTime,
  formatBlogDate,
} from '../utils/blogApi';

interface BlogsPageProps {
  onNavigate: (page: string) => void;
}

const PAGE_SIZE = 9;

export const BlogsPage: React.FC<BlogsPageProps> = ({ onNavigate }) => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Fetch categories once
  useEffect(() => {
    apiFetch('/api/blog-categories')
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok && Array.isArray(data.categories)) {
          setCategories(data.categories);
        }
      })
      .catch(() => {});
  }, []);

  // Fetch published blogs
  useEffect(() => {
    let active = true;
    const isLoadMore = page > 1;
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);

    const qs = new URLSearchParams({
      category: selectedCategory,
      search: debouncedSearch,
      sort: sortOrder,
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    apiFetch(`/api/blogs?${qs.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok && Array.isArray(data.blogs)) {
          setBlogs((prev) => (isLoadMore ? [...prev, ...data.blogs] : data.blogs));
          setTotal(Number(data.total || 0));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) {
          setLoading(false);
          setLoadingMore(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedCategory, debouncedSearch, sortOrder, page]);

  const featuredBlog =
    !debouncedSearch && selectedCategory === 'all'
      ? blogs.find((b) => b.is_featured) || blogs[0] || null
      : null;

  const gridBlogs = featuredBlog ? blogs.filter((b) => b.id !== featuredBlog.id) : blogs;
  const hasMore = blogs.length < total;

  const openBlog = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(`blogs/${slug}`);
  };

  return (
    <div className="pt-20 bg-white text-slate-900 min-h-screen">
      {/* A. BLOG HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1F4D] text-white py-16 lg:py-24">
        <img
          src="/images/services_digital_ecosystem_1793955936218.jpg"
          alt="Skenetic Digital Blog"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">
              Skenetic Digital Blog
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Insights, Ideas &amp; Digital Updates
            </h1>
            <p className="mt-4 text-slate-300 text-base leading-relaxed">
              Practical articles and guides on technology, digital marketing, SEO, custom software development, and sustainable business growth.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH & FILTER BAR */}
      <section className="border-b border-[#D8E7FA] bg-[#F0F7FF] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, keywords..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} className="text-slate-500" />
              <label htmlFor="blog-sort" className="text-xs font-medium text-slate-600">
                Sort by:
              </label>
              <select
                id="blog-sort"
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value as 'latest' | 'oldest');
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-500 gap-3">
              <Loader2 size={28} className="animate-spin text-blue-600" />
              <p className="text-sm">Loading articles...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="py-20 text-center max-w-md mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <BookOpen size={26} />
              </div>
              <h2 className="font-display font-bold text-xl text-slate-900">
                No Articles Found
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {debouncedSearch || selectedCategory !== 'all'
                  ? 'Try adjusting your search or selecting a different category.'
                  : 'New articles are coming soon. Stay tuned for insights from Skenetic Digital.'}
              </p>
              {(debouncedSearch || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setPage(1);
                  }}
                  className="mt-5 px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-14">
              {/* B. FEATURED BLOG */}
              {featuredBlog && (
                <div>
                  <div className="mb-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                      Featured Article
                    </span>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="lg:col-span-6 bg-slate-100 min-h-[260px] lg:min-h-[360px]">
                      {featuredBlog.cover_image ? (
                        <img
                          src={featuredBlog.cover_image}
                          alt={featuredBlog.alt_text || featuredBlog.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <BookOpen size={44} />
                        </div>
                      )}
                    </div>
                    <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                            {featuredBlog.category_name || 'General'}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Calendar size={13} />
                            {formatBlogDate(featuredBlog.published_at || featuredBlog.created_at)}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock size={13} />
                            {estimateReadingTime(featuredBlog.content)}
                          </span>
                        </div>
                        <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-snug">
                          <a
                            href={`/blogs/${featuredBlog.slug}/`}
                            onClick={(e) => openBlog(featuredBlog.slug, e)}
                            className="hover:text-blue-600 transition-colors"
                          >
                            {featuredBlog.title}
                          </a>
                        </h2>
                        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                          {featuredBlog.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 pt-5 border-t border-slate-100">
                        <a
                          href={`/blogs/${featuredBlog.slug}/`}
                          onClick={(e) => openBlog(featuredBlog.slug, e)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                        >
                          <span>Read More</span>
                          <ArrowRight size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* C. ALL BLOGS GRID */}
              {gridBlogs.length > 0 && (
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-display font-bold text-2xl text-slate-900">
                      {selectedCategory === 'all' && !debouncedSearch
                        ? 'Latest Articles'
                        : 'Matching Articles'}
                    </h2>
                    <span className="text-xs text-slate-500">{total} published</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {gridBlogs.map((blog) => (
                      <article
                        key={blog.id}
                        className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all"
                      >
                        <div>
                          <a
                            href={`/blogs/${blog.slug}/`}
                            onClick={(e) => openBlog(blog.slug, e)}
                            className="block aspect-[16/10] bg-slate-100 overflow-hidden"
                          >
                            {blog.cover_image ? (
                              <img
                                src={blog.cover_image}
                                alt={blog.alt_text || blog.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <BookOpen size={32} />
                              </div>
                            )}
                          </a>

                          <div className="p-5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
                              {blog.category_name || 'General'}
                            </span>
                            <h3 className="font-display font-bold text-lg text-slate-900 leading-snug line-clamp-2">
                              <a
                                href={`/blogs/${blog.slug}/`}
                                onClick={(e) => openBlog(blog.slug, e)}
                                className="hover:text-blue-600 transition-colors"
                              >
                                {blog.title}
                              </a>
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                              {blog.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              {formatBlogDate(blog.published_at || blog.created_at)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {estimateReadingTime(blog.content)}
                            </span>
                          </div>
                          <a
                            href={`/blogs/${blog.slug}/`}
                            onClick={(e) => openBlog(blog.slug, e)}
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                          >
                            <span>Read More</span>
                            <ArrowRight size={13} />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* LOAD MORE */}
              {hasMore && (
                <div className="text-center pt-4">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {loadingMore && <Loader2 size={15} className="animate-spin" />}
                    <span>Load More Articles</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
