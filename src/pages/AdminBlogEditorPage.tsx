import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Save,
  Upload,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { RichTextEditor } from '../components/RichTextEditor';
import { BlogPreviewModal } from '../components/BlogPreviewModal';
import {
  BlogCategory,
  BlogStatus,
  slugifyText,
  uploadBlogImageFile,
} from '../utils/blogApi';

interface AdminBlogEditorPageProps {
  editId?: number | null;
  onNavigate: (page: string) => void;
}

export const AdminBlogEditorPage: React.FC<AdminBlogEditorPageProps> = ({
  editId,
  onNavigate,
}) => {
  const isEditing = Boolean(editId);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<BlogCategory[]>([]);

  // Form fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [altText, setAltText] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [author, setAuthor] = useState('Skenetic Digital');
  const [content, setContent] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [status, setStatus] = useState<BlogStatus>('draft');
  const [scheduledAt, setScheduledAt] = useState('');

  // UI state
  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const authRes = await fetch('/api/admin-auth', { credentials: 'include' });
        const authData = await authRes.json();
        if (!authData?.authenticated) {
          onNavigate('admin/blogs');
          return;
        }

        const catRes = await fetch('/api/blog-categories', { credentials: 'include' });
        const catData = await catRes.json();
        if (active && catData?.ok) {
          setCategories(catData.categories || []);
        }

        if (editId) {
          const blogRes = await fetch(`/api/blogs?id=${editId}`, { credentials: 'include' });
          const blogData = await blogRes.json();
          if (active && blogData?.ok && blogData.blog) {
            const b = blogData.blog;
            setTitle(b.title || '');
            setSlug(b.slug || '');
            setSlugManuallyEdited(true); // Preserve existing URL when editing
            setExcerpt(b.excerpt || '');
            setCoverImage(b.cover_image || '');
            setAltText(b.alt_text || '');
            setCategoryId(b.category_id ? String(b.category_id) : '');
            setAuthor(b.author || 'Skenetic Digital');
            setContent(b.content || '');
            setMetaTitle(b.meta_title || '');
            setMetaDescription(b.meta_description || '');
            setFocusKeyword(b.focus_keyword || '');
            setKeywords(b.keywords || '');
            setIsFeatured(Boolean(b.is_featured));
            setStatus(b.status || 'draft');
            if (b.scheduled_at) {
              const dt = new Date(b.scheduled_at);
              const localIso = new Date(dt.getTime() - dt.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16);
              setScheduledAt(localIso);
            }
          } else if (active) {
            setError('Blog not found.');
          }
        }
      } catch {
        if (active) setError('Failed to load editor data.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, [editId, onNavigate]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManuallyEdited && !isEditing) {
      setSlug(slugifyText(val));
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploadingCover(true);
    try {
      const { url } = await uploadBlogImageFile(file);
      setCoverImage(url);
      if (!altText && title) setAltText(title);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Cover image upload failed.');
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  const handleSave = async (overrideStatus?: BlogStatus) => {
    setError('');
    setSuccessMsg('');

    if (!title.trim()) {
      setError('Blog Title is required.');
      return;
    }
    const finalSlug = slugifyText(slug || title);
    if (!finalSlug) {
      setError('A valid URL slug is required.');
      return;
    }

    const finalStatus = overrideStatus || status;
    if (finalStatus === 'scheduled' && !scheduledAt) {
      setError('Please select a scheduled publication date and time.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id: editId || undefined,
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim(),
        content,
        cover_image: coverImage,
        alt_text: altText.trim() || title.trim(),
        category_id: categoryId ? Number(categoryId) : null,
        author: author.trim() || 'Skenetic Digital',
        meta_title: metaTitle.trim() || title.trim(),
        meta_description: metaDescription.trim() || excerpt.trim(),
        focus_keyword: focusKeyword.trim(),
        keywords: keywords.trim(),
        is_featured: isFeatured,
        status: finalStatus,
        scheduled_at:
          finalStatus === 'scheduled' && scheduledAt
            ? new Date(scheduledAt).toISOString()
            : null,
      };

      const res = await fetch('/api/blogs', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus(finalStatus);
        setSuccessMsg(
          finalStatus === 'published'
            ? 'Blog published successfully!'
            : finalStatus === 'scheduled'
            ? 'Blog scheduled successfully!'
            : 'Blog saved as draft!'
        );
        setTimeout(() => {
          onNavigate('admin/blogs');
        }, 900);
      } else {
        setError(data.error || 'Failed to save blog.');
      }
    } catch {
      setError('Network error while saving blog.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 size={28} className="animate-spin text-blue-600" />
      </div>
    );
  }

  const selectedCategoryName =
    categories.find((c) => String(c.id) === categoryId)?.name || 'Uncategorized';

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('admin/blogs')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              title="Back to Blog Management"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="font-display font-bold text-lg sm:text-xl text-slate-900">
                {isEditing ? 'Edit Blog Article' : 'Create New Blog'}
              </h1>
              <p className="text-xs text-slate-500">
                /blogs/{slug || 'your-blog-slug'}/
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Eye size={15} />
              <span>Preview</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <Save size={15} />
              <span>Save Draft</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(status === 'scheduled' ? 'scheduled' : 'published')}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              <span>{status === 'scheduled' ? 'Schedule Blog' : 'Publish Blog'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Editor Form */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-6">
        {error && (
          <div className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700 flex items-center gap-2.5">
            <AlertCircle size={17} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700 flex items-center gap-2.5">
            <CheckCircle2 size={17} className="shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Title, Slug & Excerpt */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Blog Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Importance of SEO for Modern Businesses"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Blog URL Slug <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/30">
                  <span className="px-3 py-2.5 bg-slate-50 text-xs text-slate-500 border-r border-slate-200">
                    /blogs/
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugManuallyEdited(true);
                      setSlug(slugifyText(e.target.value));
                    }}
                    placeholder="importance-of-seo-for-business"
                    className="flex-1 px-3 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Short Description / Excerpt
                </label>
                <textarea
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Write a concise 1-2 sentence summary shown on blog cards..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
            </div>

            {/* Rich Text Editor */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Blog Content
              </label>
              <RichTextEditor value={content} onChange={setContent} />
            </div>

            {/* SEO Optimization Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Globe size={16} className="text-blue-600" />
                <h2 className="font-display font-bold text-base text-slate-900">
                  SEO Settings
                </h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  SEO Meta Title
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Defaults to Blog Title if left blank"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Recommended 140-160 characters for Google Search results"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Focus Keyword
                  </label>
                  <input
                    type="text"
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    placeholder="e.g. SEO services in Tamil Nadu"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Keywords (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="digital marketing, google ranking, seo"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Settings & Cover Image) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Publishing Options */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">
                Publishing Settings
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Publication Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as BlogStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>

              {status === 'scheduled' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Scheduled Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Blog Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Author Name
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-700">Featured Blog</span>
                <button
                  type="button"
                  onClick={() => setIsFeatured((v) => !v)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isFeatured
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {isFeatured ? 'Yes' : 'No'}
                </button>
              </div>
            </div>

            {/* Cover Image Upload */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider">
                Blog Cover Image
              </h2>

              {coverImage ? (
                <div className="space-y-3">
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={coverImage}
                      alt={altText || title}
                      className="w-full h-44 object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => coverInputRef.current?.click()}
                      className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Replace Image
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoverImage('')}
                      className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                      title="Remove cover image"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={uploadingCover}
                  onClick={() => coverInputRef.current?.click()}
                  className="w-full py-10 px-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-400 bg-slate-50/70 flex flex-col items-center justify-center gap-2 text-slate-500 cursor-pointer transition-colors"
                >
                  {uploadingCover ? (
                    <Loader2 size={24} className="animate-spin text-blue-600" />
                  ) : (
                    <Upload size={24} className="text-blue-600" />
                  )}
                  <span className="text-xs font-semibold text-slate-700">
                    {uploadingCover ? 'Uploading...' : 'Click to upload cover image'}
                  </span>
                  <span className="text-[11px] text-slate-400">JPG, PNG, WebP (Max 5 MB)</span>
                </button>
              )}

              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleCoverUpload}
                className="hidden"
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Cover Image Alt Text (SEO)
                </label>
                <input
                  type="text"
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  placeholder="Describe the cover image"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview Modal */}
      <BlogPreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title={title}
        slug={slug}
        excerpt={excerpt}
        content={content}
        coverImage={coverImage}
        altText={altText}
        categoryName={selectedCategoryName}
        author={author}
        metaTitle={metaTitle}
        metaDescription={metaDescription}
        focusKeyword={focusKeyword}
      />
    </div>
  );
};
