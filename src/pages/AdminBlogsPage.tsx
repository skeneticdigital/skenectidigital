import React, { useEffect, useState } from 'react';
import {
  FileText,
  Plus,
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  FileEdit,
  BarChart3,
  Tag,
  LogOut,
  ExternalLink,
  Search,
  Loader2,
  Lock,
  AlertCircle,
  Globe,
} from 'lucide-react';
import { BlogCategory, BlogPost, BlogStats, formatBlogDate } from '../utils/blogApi';

interface AdminBlogsPageProps {
  onNavigate: (page: string) => void;
}

export const AdminBlogsPage: React.FC<AdminBlogsPageProps> = ({ onNavigate }) => {
  const [authChecked, setAuthChecked] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('admin@skeneticdigital.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'blogs' | 'categories'>('blogs');
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [stats, setStats] = useState<BlogStats>({
    total: 0,
    published: 0,
    draft: 0,
    scheduled: 0,
    totalViews: 0,
  });
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'scheduled'>('all');

  // Category CRUD state
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCatId, setEditingCatId] = useState<number | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [catError, setCatError] = useState('');
  const [catSaving, setCatSaving] = useState(false);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [actionBusyId, setActionBusyId] = useState<number | null>(null);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/admin-auth', { credentials: 'include' });
      const data = await res.json();
      if (data?.authenticated && data?.admin?.email) {
        setAdminEmail(data.admin.email);
      } else {
        setAdminEmail(null);
      }
    } catch {
      setAdminEmail(null);
    } finally {
      setAuthChecked(true);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [blogsRes, catsRes] = await Promise.all([
        fetch('/api/blogs?all=1&limit=100', { credentials: 'include' }),
        fetch('/api/blog-categories', { credentials: 'include' }),
      ]);
      const blogsData = await blogsRes.json();
      const catsData = await catsRes.json();

      if (blogsData?.ok) {
        setBlogs(blogsData.blogs || []);
        if (blogsData.stats) setStats(blogsData.stats);
      }
      if (catsData?.ok) {
        setCategories(catsData.categories || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void checkAuth();
  }, []);

  useEffect(() => {
    if (adminEmail) {
      void loadDashboardData();
    }
  }, [adminEmail]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setAdminEmail(data.admin.email);
        setLoginPassword('');
      } else {
        setLoginError(data.error || 'Invalid credentials.');
      }
    } catch {
      setLoginError('Unable to reach authentication server.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin-auth', { method: 'DELETE', credentials: 'include' }).catch(() => {});
    setAdminEmail(null);
  };

  const handleTogglePublish = async (blog: BlogPost) => {
    setActionBusyId(blog.id);
    try {
      const action = blog.status === 'published' ? 'unpublish' : 'publish';
      const res = await fetch('/api/blogs', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ action, id: blog.id }),
      });
      if (res.ok) {
        await loadDashboardData();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionBusyId(deleteTarget.id);
    try {
      const res = await fetch(`/api/blogs?id=${deleteTarget.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setDeleteTarget(null);
        await loadDashboardData();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setCatError('');
    setCatSaving(true);
    try {
      const res = await fetch('/api/blog-categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setNewCategoryName('');
        await loadDashboardData();
      } else {
        setCatError(data.error || 'Failed to add category.');
      }
    } finally {
      setCatSaving(false);
    }
  };

  const handleUpdateCategory = async (id: number) => {
    if (!editingCatName.trim()) return;
    setCatError('');
    setCatSaving(true);
    try {
      const res = await fetch('/api/blog-categories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id, name: editingCatName.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setEditingCatId(null);
        setEditingCatName('');
        await loadDashboardData();
      } else {
        setCatError(data.error || 'Failed to update category.');
      }
    } finally {
      setCatSaving(false);
    }
  };

  const handleDeleteCategory = async (cat: BlogCategory) => {
    if (!window.confirm(`Delete category "${cat.name}"? Blogs in this category will become uncategorized.`)) {
      return;
    }
    const res = await fetch(`/api/blog-categories?id=${cat.id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      await loadDashboardData();
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 size={28} className="animate-spin text-blue-600" />
      </div>
    );
  }

  // Admin Login Screen
  if (!adminEmail) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-lg p-8">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
            <Lock size={22} />
          </div>
          <h1 className="font-display font-bold text-2xl text-slate-900">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign in to access Skenetic Digital Blog Management.
          </p>

          {loginError && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@skeneticdigital.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-2.5 pr-16 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-blue-600 cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loggingIn && <Loader2 size={15} className="animate-spin" />}
              <span>Sign In to Admin Dashboard</span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-xs font-semibold text-slate-500 hover:text-blue-600"
            >
              ← Return to Website
            </a>
          </div>
        </div>
      </div>
    );
  }

  const filteredBlogs = blogs.filter((b) => {
    if (statusFilter !== 'all' && b.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q) ||
        (b.category_name || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white shrink-0 flex flex-col justify-between p-5">
        <div>
          <div className="pb-5 mb-5 border-b border-slate-800">
            <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
              Skenetic Digital
            </p>
            <h2 className="font-display font-bold text-lg text-white mt-0.5">
              Admin Dashboard
            </h2>
            <p className="text-xs text-slate-400 truncate mt-1">{adminEmail}</p>
          </div>

          <nav className="space-y-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('blogs')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'blogs'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <FileText size={16} />
              <span>Blog Management</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Tag size={16} />
              <span>Categories</span>
            </button>
            <a
              href="/blogs/"
              target="_blank"
              rel="noreferrer noopener"
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Globe size={16} />
              <span>View Public Blogs</span>
              <ExternalLink size={12} className="ml-auto opacity-60" />
            </a>
          </nav>
        </div>

        <div className="pt-5 mt-6 border-t border-slate-800 space-y-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            ← Back to Website
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-red-300 hover:text-red-200 hover:bg-red-950/40 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
        {activeTab === 'blogs' ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                  Blog Management
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Create, edit, publish, schedule, and manage all website articles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admin/blogs/create')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Plus size={16} />
                <span>Create New Blog</span>
              </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: 'Total Blogs', value: stats.total, icon: FileText, color: 'text-blue-600 bg-blue-50' },
                { label: 'Published', value: stats.published, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Drafts', value: stats.draft, icon: FileEdit, color: 'text-slate-600 bg-slate-100' },
                { label: 'Scheduled', value: stats.scheduled, icon: Clock, color: 'text-amber-600 bg-amber-50' },
                { label: 'Total Views', value: stats.totalViews, icon: BarChart3, color: 'text-indigo-600 bg-indigo-50' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.color} mb-3`}>
                    <card.icon size={18} />
                  </div>
                  <p className="text-2xl font-display font-bold text-slate-900">{card.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{card.label}</p>
                </div>
              ))}
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, slug, category..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {(['all', 'published', 'draft', 'scheduled'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                      statusFilter === st
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Blogs Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              {loading ? (
                <div className="py-16 flex justify-center">
                  <Loader2 size={24} className="animate-spin text-blue-600" />
                </div>
              ) : filteredBlogs.length === 0 ? (
                <div className="py-16 text-center px-4">
                  <p className="text-sm text-slate-500">No blogs found. Click "+ Create New Blog" to publish your first article.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-4 font-semibold">Article</th>
                        <th className="py-3.5 px-4 font-semibold">Category</th>
                        <th className="py-3.5 px-4 font-semibold">Status</th>
                        <th className="py-3.5 px-4 font-semibold">Views</th>
                        <th className="py-3.5 px-4 font-semibold">Date</th>
                        <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredBlogs.map((blog) => (
                        <tr key={blog.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              {blog.cover_image ? (
                                <img
                                  src={blog.cover_image}
                                  alt={blog.title}
                                  className="w-12 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-9 rounded-lg bg-slate-100 border border-slate-200 shrink-0" />
                              )}
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 truncate max-w-xs">
                                  {blog.title}
                                </p>
                                <p className="text-xs text-slate-400 truncate max-w-xs">
                                  /blogs/{blog.slug}/
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">
                            {blog.category_name || 'Uncategorized'}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                                blog.status === 'published'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : blog.status === 'scheduled'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {blog.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600">{blog.views || 0}</td>
                          <td className="py-3.5 px-4 text-xs text-slate-500">
                            {formatBlogDate(blog.published_at || blog.created_at)}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center justify-end gap-1.5">
                              {blog.status === 'published' && (
                                <a
                                  href={`/blogs/${blog.slug}/`}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  title="View Live"
                                  className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                                >
                                  <Eye size={15} />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onNavigate(`admin/blogs/edit/${blog.id}`)}
                                title="Edit Blog"
                                className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                disabled={actionBusyId === blog.id}
                                onClick={() => handleTogglePublish(blog)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                                  blog.status === 'published'
                                    ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                }`}
                              >
                                {blog.status === 'published' ? 'Unpublish' : 'Publish'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(blog)}
                                title="Delete Blog"
                                className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* CATEGORIES MANAGEMENT */
          <div className="space-y-6 max-w-3xl">
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                Blog Categories
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Add, rename, or remove categories assigned to your blog articles.
              </p>
            </div>

            {catError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {catError}
              </div>
            )}

            <form onSubmit={handleCreateCategory} className="flex gap-3">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New category name (e.g. Cloud Computing)"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="submit"
                disabled={catSaving}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                Add Category
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 flex items-center justify-between gap-3">
                  {editingCatId === cat.id ? (
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        type="text"
                        value={editingCatName}
                        onChange={(e) => setEditingCatName(e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg border border-blue-400 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => handleUpdateCategory(cat.id)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCatId(null)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="font-semibold text-sm text-slate-900">{cat.name}</p>
                        <p className="text-xs text-slate-400">/{cat.slug}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCatId(cat.id);
                            setEditingCatName(cat.name);
                          }}
                          className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCategory(cat)}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-slate-200">
            <h3 className="font-display font-bold text-lg text-slate-900">Delete Blog Post?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to permanently delete <strong>"{deleteTarget.title}"</strong>? This action cannot be undone.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={actionBusyId === deleteTarget.id}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 cursor-pointer disabled:opacity-60"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
