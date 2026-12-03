export type BlogStatus = 'draft' | 'published' | 'scheduled';

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category_id: number | null;
  category_name?: string;
  category_slug?: string;
  author: string;
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  keywords: string;
  alt_text: string;
  is_featured: boolean;
  status: BlogStatus;
  scheduled_at: string | null;
  published_at: string | null;
  views: number;
  created_at: string;
  updated_at: string;
}

export interface BlogStats {
  total: number;
  published: number;
  draft: number;
  scheduled: number;
  totalViews: number;
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function estimateReadingTime(htmlContent: string): string {
  const text = (htmlContent || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function formatBlogDate(isoDate?: string | null): string {
  if (!isoDate) return 'Not published';
  try {
    return new Date(isoDate).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

const ADMIN_TOKEN_KEY = 'skenetic_admin_token';
const DEFAULT_REMOTE_API = 'https://skenectidigital.vercel.app';

export function getApiBaseUrl(): string {
  const envBase = (import.meta as { env?: Record<string, string> }).env?.VITE_API_BASE_URL?.trim();
  if (envBase) return envBase.replace(/\/+$/, '');
  if (typeof window !== 'undefined') {
    const host = window.location.hostname.toLowerCase();
    // Static cPanel hosting on skeneticdigital.com uses the live serverless API backend
    if (host === 'skeneticdigital.com' || host === 'www.skeneticdigital.com') {
      return DEFAULT_REMOTE_API;
    }
  }
  return '';
}

export function getAdminToken(): string | null {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore
  }
}

export function resolveApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = getApiBaseUrl();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  const token = getAdminToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return fetch(resolveApiUrl(path), {
    ...init,
    headers,
    credentials: 'include',
  });
}

export async function uploadBlogImageFile(file: File): Promise<{ url: string; id: string }> {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type.toLowerCase())) {
    throw new Error('Only JPG, PNG, WebP, and GIF images are allowed.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must be 5 MB or less.');
  }

  const dataBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  const res = await apiFetch('/api/blog-images', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      filename: file.name,
      mimeType: file.type,
      dataBase64,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    url?: string;
    id?: string;
    error?: string;
  };

  if (!res.ok || !data.ok || !data.url) {
    throw new Error(data.error || 'Image upload failed.');
  }

  return { url: resolveApiUrl(data.url), id: data.id || '' };
}
