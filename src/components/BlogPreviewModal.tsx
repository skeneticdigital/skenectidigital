import React from 'react';
import { ArrowLeft, Calendar, Clock, User, Globe } from 'lucide-react';
import { estimateReadingTime, formatBlogDate } from '../utils/blogApi';

interface BlogPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  altText: string;
  categoryName: string;
  author: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
}

export const BlogPreviewModal: React.FC<BlogPreviewModalProps> = ({
  isOpen,
  onClose,
  title,
  slug,
  excerpt,
  content,
  coverImage,
  altText,
  categoryName,
  author,
  metaTitle,
  metaDescription,
  focusKeyword,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="min-h-screen py-6 px-4 sm:px-6 flex justify-center">
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-auto border border-slate-200">
          {/* Top Bar */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-blue-600 text-xs font-semibold">
                Live Preview
              </span>
              <span className="text-xs sm:text-sm text-slate-300 hidden sm:inline">
                Exact appearance on skeneticdigital.com/blogs/{slug || 'your-slug'}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Return to Editing</span>
            </button>
          </div>

          {/* Article Preview */}
          <div className="p-6 sm:p-10">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                {categoryName || 'Uncategorized'}
              </span>
              <h1 className="mt-4 font-display font-bold text-3xl sm:text-4xl text-slate-900 leading-tight">
                {title || 'Untitled Blog Post'}
              </h1>
              {excerpt && (
                <p className="mt-3 text-slate-600 text-base leading-relaxed">{excerpt}</p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-slate-500 border-y border-slate-100 py-3">
                <span className="flex items-center gap-1.5">
                  <User size={14} className="text-blue-600" />
                  {author || 'Skenetic Digital'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-blue-600" />
                  {formatBlogDate(new Date().toISOString())}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-blue-600" />
                  {estimateReadingTime(content)}
                </span>
              </div>
            </div>

            {coverImage && (
              <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={coverImage}
                  alt={altText || title}
                  className="w-full max-h-[440px] object-cover"
                />
              </div>
            )}

            <article
              className="blog-prose text-slate-800"
              dangerouslySetInnerHTML={{
                __html: content || '<p class="text-slate-400">No content written yet.</p>',
              }}
            />

            {/* SEO Search Preview */}
            <div className="mt-10 p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                <Globe size={14} className="text-blue-600" />
                <span>Google Search SEO Preview</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <p className="text-xs text-emerald-700 truncate">
                  https://skeneticdigital.com/blogs/{slug || 'your-blog-slug'}/
                </p>
                <p className="text-lg font-semibold text-blue-700 mt-0.5 line-clamp-1">
                  {metaTitle || title || 'SEO Meta Title'}
                </p>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {metaDescription || excerpt || 'SEO meta description will appear here.'}
                </p>
                {focusKeyword && (
                  <p className="text-[11px] text-slate-400 mt-2">
                    Focus Keyword: <strong className="text-slate-700">{focusKeyword}</strong>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
