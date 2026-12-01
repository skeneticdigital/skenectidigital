import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Pool } from 'pg';
import { slugify } from './auth.ts';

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

export interface BlogImageRecord {
  id: string;
  filename: string;
  mime_type: string;
  data: string; // base64 without data: prefix
  size_bytes: number;
  created_at: string;
}

export const DEFAULT_CATEGORIES = [
  'Digital Marketing',
  'SEO',
  'Website Development',
  'Software Development',
  'AI & Technology',
  'Business Growth',
  'Social Media Marketing',
  'Web Design',
];

const DATABASE_URL = process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || '';

let pgPool: Pool | null = null;
let pgInitialized = false;

function getPool(): Pool | null {
  if (!DATABASE_URL) return null;
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: DATABASE_URL,
      ssl: DATABASE_URL.includes('localhost') || DATABASE_URL.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pgPool;
}

async function ensurePgSchema(): Promise<void> {
  const pool = getPool();
  if (!pool || pgInitialized) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS blog_categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) UNIQUE NOT NULL,
      slug VARCHAR(140) UNIQUE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      category_id INTEGER REFERENCES blog_categories(id) ON DELETE SET NULL,
      author VARCHAR(120) NOT NULL DEFAULT 'Skenetic Digital',
      meta_title VARCHAR(255) NOT NULL DEFAULT '',
      meta_description TEXT NOT NULL DEFAULT '',
      focus_keyword VARCHAR(160) NOT NULL DEFAULT '',
      keywords TEXT NOT NULL DEFAULT '',
      alt_text VARCHAR(255) NOT NULL DEFAULT '',
      is_featured BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(20) NOT NULL DEFAULT 'draft',
      scheduled_at TIMESTAMPTZ,
      published_at TIMESTAMPTZ,
      views INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS blog_images (
      id VARCHAR(64) PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      mime_type VARCHAR(80) NOT NULL,
      data TEXT NOT NULL,
      size_bytes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_blogs_status ON blogs(status);
    CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
    CREATE INDEX IF NOT EXISTS idx_blogs_category_id ON blogs(category_id);
  `);

  for (const name of DEFAULT_CATEGORIES) {
    const slug = slugify(name);
    await pool.query(
      `INSERT INTO blog_categories (name, slug) VALUES ($1, $2) ON CONFLICT (slug) DO NOTHING`,
      [name, slug]
    );
  }

  pgInitialized = true;
}

// =============================================================================
// Local persistent disk fallback (only when DATABASE_URL is not configured)
// =============================================================================
interface LocalDbStore {
  nextCategoryId: number;
  nextBlogId: number;
  categories: BlogCategory[];
  blogs: BlogPost[];
  images: BlogImageRecord[];
}

const LOCAL_DB_DIR = path.resolve(process.cwd(), '.data');
const LOCAL_DB_FILE = path.join(LOCAL_DB_DIR, 'skenetic-blog-db.json');

function readLocalDb(): LocalDbStore {
  if (!fs.existsSync(LOCAL_DB_DIR)) {
    fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(LOCAL_DB_FILE)) {
    const now = new Date().toISOString();
    const initial: LocalDbStore = {
      nextCategoryId: DEFAULT_CATEGORIES.length + 1,
      nextBlogId: 1,
      categories: DEFAULT_CATEGORIES.map((name, idx) => ({
        id: idx + 1,
        name,
        slug: slugify(name),
        created_at: now,
      })),
      blogs: [],
      images: [],
    };
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(LOCAL_DB_FILE, 'utf8');
    return JSON.parse(raw) as LocalDbStore;
  } catch {
    const now = new Date().toISOString();
    return {
      nextCategoryId: DEFAULT_CATEGORIES.length + 1,
      nextBlogId: 1,
      categories: DEFAULT_CATEGORIES.map((name, idx) => ({
        id: idx + 1,
        name,
        slug: slugify(name),
        created_at: now,
      })),
      blogs: [],
      images: [],
    };
  }
}

function writeLocalDb(store: LocalDbStore): void {
  if (!fs.existsSync(LOCAL_DB_DIR)) {
    fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  }
  fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(store, null, 2), 'utf8');
}

function enrichLocalBlog(blog: BlogPost, categories: BlogCategory[]): BlogPost {
  const cat = categories.find((c) => c.id === blog.category_id);
  return {
    ...blog,
    category_name: cat?.name || 'Uncategorized',
    category_slug: cat?.slug || 'uncategorized',
  };
}

// =============================================================================
// Public & Admin Database Operations
// =============================================================================

export async function promoteScheduledBlogs(): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    await pool.query(
      `UPDATE blogs
       SET status = 'published', published_at = COALESCE(published_at, scheduled_at, NOW()), updated_at = NOW()
       WHERE status = 'scheduled' AND scheduled_at IS NOT NULL AND scheduled_at <= NOW()`
    );
    return;
  }

  const db = readLocalDb();
  const nowMs = Date.now();
  let changed = false;
  for (const b of db.blogs) {
    if (b.status === 'scheduled' && b.scheduled_at && new Date(b.scheduled_at).getTime() <= nowMs) {
      b.status = 'published';
      b.published_at = b.published_at || b.scheduled_at || new Date().toISOString();
      b.updated_at = new Date().toISOString();
      changed = true;
    }
  }
  if (changed) writeLocalDb(db);
}

// ---------- Categories ----------

export async function listCategories(): Promise<BlogCategory[]> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogCategory>(
      `SELECT id, name, slug, created_at FROM blog_categories ORDER BY name ASC`
    );
    return rows;
  }
  const db = readLocalDb();
  return [...db.categories].sort((a, b) => a.name.localeCompare(b.name));
}

export async function createCategory(name: string): Promise<BlogCategory> {
  const cleanName = name.trim();
  const slug = slugify(cleanName);
  if (!cleanName || !slug) throw new Error('Category name is required.');

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogCategory>(
      `INSERT INTO blog_categories (name, slug) VALUES ($1, $2) RETURNING id, name, slug, created_at`,
      [cleanName, slug]
    );
    return rows[0];
  }

  const db = readLocalDb();
  if (db.categories.some((c) => c.slug === slug || c.name.toLowerCase() === cleanName.toLowerCase())) {
    throw new Error('Category already exists.');
  }
  const cat: BlogCategory = {
    id: db.nextCategoryId++,
    name: cleanName,
    slug,
    created_at: new Date().toISOString(),
  };
  db.categories.push(cat);
  writeLocalDb(db);
  return cat;
}

export async function updateCategory(id: number, name: string): Promise<BlogCategory | null> {
  const cleanName = name.trim();
  const slug = slugify(cleanName);
  if (!cleanName || !slug) throw new Error('Category name is required.');

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogCategory>(
      `UPDATE blog_categories SET name = $1, slug = $2 WHERE id = $3 RETURNING id, name, slug, created_at`,
      [cleanName, slug, id]
    );
    return rows[0] || null;
  }

  const db = readLocalDb();
  const cat = db.categories.find((c) => c.id === id);
  if (!cat) return null;
  cat.name = cleanName;
  cat.slug = slug;
  writeLocalDb(db);
  return cat;
}

export async function deleteCategory(id: number): Promise<boolean> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const res = await pool.query(`DELETE FROM blog_categories WHERE id = $1`, [id]);
    return (res.rowCount || 0) > 0;
  }

  const db = readLocalDb();
  const before = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  for (const b of db.blogs) {
    if (b.category_id === id) b.category_id = null;
  }
  if (db.categories.length !== before) {
    writeLocalDb(db);
    return true;
  }
  return false;
}

// ---------- Blogs ----------

export interface BlogListOptions {
  publishedOnly?: boolean;
  category?: string;
  search?: string;
  sort?: 'latest' | 'oldest';
  page?: number;
  limit?: number;
}

export async function listBlogs(options: BlogListOptions = {}): Promise<{
  blogs: BlogPost[];
  total: number;
  stats: {
    total: number;
    published: number;
    draft: number;
    scheduled: number;
    totalViews: number;
  };
}> {
  await promoteScheduledBlogs();

  const {
    publishedOnly = false,
    category = '',
    search = '',
    sort = 'latest',
    page = 1,
    limit = 50,
  } = options;

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (publishedOnly) {
      conditions.push(`b.status = 'published'`);
    }
    if (category && category !== 'all') {
      params.push(category);
      conditions.push(`(c.slug = $${params.length} OR c.name ILIKE $${params.length})`);
    }
    if (search.trim()) {
      params.push(`%${search.trim()}%`);
      conditions.push(
        `(b.title ILIKE $${params.length} OR b.excerpt ILIKE $${params.length} OR b.keywords ILIKE $${params.length})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const orderDir = sort === 'oldest' ? 'ASC' : 'DESC';
    const orderCol = publishedOnly ? 'COALESCE(b.published_at, b.created_at)' : 'b.created_at';

    const countRes = await pool.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count
       FROM blogs b
       LEFT JOIN blog_categories c ON b.category_id = c.id
       ${whereClause}`,
      params
    );
    const total = Number(countRes.rows[0]?.count || 0);

    const offset = Math.max(0, (page - 1) * limit);
    const listParams = [...params, limit, offset];
    const { rows } = await pool.query<BlogPost>(
      `SELECT b.*, COALESCE(c.name, 'Uncategorized') AS category_name, COALESCE(c.slug, 'uncategorized') AS category_slug
       FROM blogs b
       LEFT JOIN blog_categories c ON b.category_id = c.id
       ${whereClause}
       ORDER BY ${orderCol} ${orderDir}
       LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
      listParams
    );

    const statsRes = await pool.query<{
      total: string;
      published: string;
      draft: string;
      scheduled: string;
      total_views: string;
    }>(`
      SELECT
        COUNT(*)::text AS total,
        COUNT(*) FILTER (WHERE status = 'published')::text AS published,
        COUNT(*) FILTER (WHERE status = 'draft')::text AS draft,
        COUNT(*) FILTER (WHERE status = 'scheduled')::text AS scheduled,
        COALESCE(SUM(views), 0)::text AS total_views
      FROM blogs
    `);
    const s = statsRes.rows[0];

    return {
      blogs: rows,
      total,
      stats: {
        total: Number(s?.total || 0),
        published: Number(s?.published || 0),
        draft: Number(s?.draft || 0),
        scheduled: Number(s?.scheduled || 0),
        totalViews: Number(s?.total_views || 0),
      },
    };
  }

  // Local fallback
  const db = readLocalDb();
  const stats = {
    total: db.blogs.length,
    published: db.blogs.filter((b) => b.status === 'published').length,
    draft: db.blogs.filter((b) => b.status === 'draft').length,
    scheduled: db.blogs.filter((b) => b.status === 'scheduled').length,
    totalViews: db.blogs.reduce((acc, b) => acc + (b.views || 0), 0),
  };

  let items = db.blogs.map((b) => enrichLocalBlog(b, db.categories));
  if (publishedOnly) {
    items = items.filter((b) => b.status === 'published');
  }
  if (category && category !== 'all') {
    const q = category.toLowerCase();
    items = items.filter(
      (b) => b.category_slug?.toLowerCase() === q || b.category_name?.toLowerCase() === q
    );
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.keywords.toLowerCase().includes(q)
    );
  }

  items.sort((a, b) => {
    const da = new Date(publishedOnly ? a.published_at || a.created_at : a.created_at).getTime();
    const dbTime = new Date(publishedOnly ? b.published_at || b.created_at : b.created_at).getTime();
    return sort === 'oldest' ? da - dbTime : dbTime - da;
  });

  const total = items.length;
  const start = Math.max(0, (page - 1) * limit);
  const paged = items.slice(start, start + limit);

  return { blogs: paged, total, stats };
}

export async function getBlogBySlug(slug: string, includeUnpublished = false): Promise<BlogPost | null> {
  await promoteScheduledBlogs();
  const cleanSlug = slug.trim().toLowerCase();

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogPost>(
      `SELECT b.*, COALESCE(c.name, 'Uncategorized') AS category_name, COALESCE(c.slug, 'uncategorized') AS category_slug
       FROM blogs b
       LEFT JOIN blog_categories c ON b.category_id = c.id
       WHERE b.slug = $1 ${includeUnpublished ? '' : `AND b.status = 'published'`}
       LIMIT 1`,
      [cleanSlug]
    );
    return rows[0] || null;
  }

  const db = readLocalDb();
  const found = db.blogs.find(
    (b) => b.slug.toLowerCase() === cleanSlug && (includeUnpublished || b.status === 'published')
  );
  return found ? enrichLocalBlog(found, db.categories) : null;
}

export async function getBlogById(id: number): Promise<BlogPost | null> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogPost>(
      `SELECT b.*, COALESCE(c.name, 'Uncategorized') AS category_name, COALESCE(c.slug, 'uncategorized') AS category_slug
       FROM blogs b
       LEFT JOIN blog_categories c ON b.category_id = c.id
       WHERE b.id = $1
       LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  }

  const db = readLocalDb();
  const found = db.blogs.find((b) => b.id === id);
  return found ? enrichLocalBlog(found, db.categories) : null;
}

export interface CreateOrUpdateBlogInput {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  category_id?: number | null;
  author?: string;
  meta_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  keywords?: string;
  alt_text?: string;
  is_featured?: boolean;
  status?: BlogStatus;
  scheduled_at?: string | null;
}

export async function createBlog(input: CreateOrUpdateBlogInput): Promise<BlogPost> {
  const title = input.title.trim();
  const baseSlug = slugify(input.slug?.trim() || title);
  if (!title) throw new Error('Blog title is required.');
  if (!baseSlug) throw new Error('Valid blog URL slug is required.');

  const status: BlogStatus =
    input.status === 'published' || input.status === 'scheduled' ? input.status : 'draft';
  const now = new Date().toISOString();
  const publishedAt = status === 'published' ? now : null;
  const scheduledAt = status === 'scheduled' && input.scheduled_at ? input.scheduled_at : null;

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogPost>(
      `INSERT INTO blogs (
        title, slug, excerpt, content, cover_image, category_id, author,
        meta_title, meta_description, focus_keyword, keywords, alt_text,
        is_featured, status, scheduled_at, published_at, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12,
        $13, $14, $15, $16, NOW(), NOW()
      ) RETURNING *`,
      [
        title,
        baseSlug,
        (input.excerpt || '').trim(),
        input.content || '',
        (input.cover_image || '').trim(),
        input.category_id || null,
        (input.author || 'Skenetic Digital').trim(),
        (input.meta_title || title).trim(),
        (input.meta_description || input.excerpt || '').trim(),
        (input.focus_keyword || '').trim(),
        (input.keywords || '').trim(),
        (input.alt_text || title).trim(),
        Boolean(input.is_featured),
        status,
        scheduledAt,
        publishedAt,
      ]
    );
    return (await getBlogById(rows[0].id)) || rows[0];
  }

  const db = readLocalDb();
  if (db.blogs.some((b) => b.slug === baseSlug)) {
    throw new Error('A blog with this URL slug already exists. Please choose another slug.');
  }

  const newBlog: BlogPost = {
    id: db.nextBlogId++,
    title,
    slug: baseSlug,
    excerpt: (input.excerpt || '').trim(),
    content: input.content || '',
    cover_image: (input.cover_image || '').trim(),
    category_id: input.category_id || null,
    author: (input.author || 'Skenetic Digital').trim(),
    meta_title: (input.meta_title || title).trim(),
    meta_description: (input.meta_description || input.excerpt || '').trim(),
    focus_keyword: (input.focus_keyword || '').trim(),
    keywords: (input.keywords || '').trim(),
    alt_text: (input.alt_text || title).trim(),
    is_featured: Boolean(input.is_featured),
    status,
    scheduled_at: scheduledAt,
    published_at: publishedAt,
    views: 0,
    created_at: now,
    updated_at: now,
  };
  db.blogs.push(newBlog);
  writeLocalDb(db);
  return enrichLocalBlog(newBlog, db.categories);
}

export async function updateBlog(id: number, input: Partial<CreateOrUpdateBlogInput>): Promise<BlogPost | null> {
  const existing = await getBlogById(id);
  if (!existing) return null;

  const title = input.title !== undefined ? input.title.trim() : existing.title;
  const slug = input.slug !== undefined && input.slug.trim() ? slugify(input.slug) : existing.slug;
  const status: BlogStatus =
    input.status === 'draft' || input.status === 'published' || input.status === 'scheduled'
      ? input.status
      : existing.status;

  let publishedAt = existing.published_at;
  if (status === 'published' && !publishedAt) {
    publishedAt = new Date().toISOString();
  }
  const scheduledAt =
    status === 'scheduled'
      ? input.scheduled_at !== undefined
        ? input.scheduled_at
        : existing.scheduled_at
      : null;

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    await pool.query(
      `UPDATE blogs SET
        title = $1,
        slug = $2,
        excerpt = $3,
        content = $4,
        cover_image = $5,
        category_id = $6,
        author = $7,
        meta_title = $8,
        meta_description = $9,
        focus_keyword = $10,
        keywords = $11,
        alt_text = $12,
        is_featured = $13,
        status = $14,
        scheduled_at = $15,
        published_at = $16,
        updated_at = NOW()
      WHERE id = $17`,
      [
        title,
        slug,
        input.excerpt !== undefined ? input.excerpt.trim() : existing.excerpt,
        input.content !== undefined ? input.content : existing.content,
        input.cover_image !== undefined ? input.cover_image.trim() : existing.cover_image,
        input.category_id !== undefined ? input.category_id : existing.category_id,
        input.author !== undefined ? input.author.trim() : existing.author,
        input.meta_title !== undefined ? input.meta_title.trim() : existing.meta_title,
        input.meta_description !== undefined ? input.meta_description.trim() : existing.meta_description,
        input.focus_keyword !== undefined ? input.focus_keyword.trim() : existing.focus_keyword,
        input.keywords !== undefined ? input.keywords.trim() : existing.keywords,
        input.alt_text !== undefined ? input.alt_text.trim() : existing.alt_text,
        input.is_featured !== undefined ? Boolean(input.is_featured) : existing.is_featured,
        status,
        scheduledAt,
        publishedAt,
        id,
      ]
    );
    return getBlogById(id);
  }

  const db = readLocalDb();
  const idx = db.blogs.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  if (db.blogs.some((b) => b.slug === slug && b.id !== id)) {
    throw new Error('Another blog already uses this URL slug.');
  }

  const updated: BlogPost = {
    ...db.blogs[idx],
    title,
    slug,
    excerpt: input.excerpt !== undefined ? input.excerpt.trim() : existing.excerpt,
    content: input.content !== undefined ? input.content : existing.content,
    cover_image: input.cover_image !== undefined ? input.cover_image.trim() : existing.cover_image,
    category_id: input.category_id !== undefined ? input.category_id : existing.category_id,
    author: input.author !== undefined ? input.author.trim() : existing.author,
    meta_title: input.meta_title !== undefined ? input.meta_title.trim() : existing.meta_title,
    meta_description: input.meta_description !== undefined ? input.meta_description.trim() : existing.meta_description,
    focus_keyword: input.focus_keyword !== undefined ? input.focus_keyword.trim() : existing.focus_keyword,
    keywords: input.keywords !== undefined ? input.keywords.trim() : existing.keywords,
    alt_text: input.alt_text !== undefined ? input.alt_text.trim() : existing.alt_text,
    is_featured: input.is_featured !== undefined ? Boolean(input.is_featured) : existing.is_featured,
    status,
    scheduled_at: scheduledAt,
    published_at: publishedAt,
    updated_at: new Date().toISOString(),
  };
  db.blogs[idx] = updated;
  writeLocalDb(db);
  return enrichLocalBlog(updated, db.categories);
}

export async function deleteBlog(id: number): Promise<boolean> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const res = await pool.query(`DELETE FROM blogs WHERE id = $1`, [id]);
    return (res.rowCount || 0) > 0;
  }

  const db = readLocalDb();
  const before = db.blogs.length;
  db.blogs = db.blogs.filter((b) => b.id !== id);
  if (db.blogs.length !== before) {
    writeLocalDb(db);
    return true;
  }
  return false;
}

export async function incrementBlogViews(slug: string): Promise<number> {
  const cleanSlug = slug.trim().toLowerCase();
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<{ views: number }>(
      `UPDATE blogs SET views = views + 1 WHERE slug = $1 AND status = 'published' RETURNING views`,
      [cleanSlug]
    );
    return rows[0]?.views || 0;
  }

  const db = readLocalDb();
  const found = db.blogs.find((b) => b.slug.toLowerCase() === cleanSlug && b.status === 'published');
  if (!found) return 0;
  found.views = (found.views || 0) + 1;
  writeLocalDb(db);
  return found.views;
}

// ---------- Images ----------

export async function saveBlogImage(
  filename: string,
  mimeType: string,
  base64Data: string
): Promise<BlogImageRecord> {
  const id = crypto.randomUUID().replace(/-/g, '');
  const cleanBase64 = base64Data.replace(/^data:[^;]+;base64,/, '');
  const sizeBytes = Buffer.byteLength(cleanBase64, 'base64');

  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogImageRecord>(
      `INSERT INTO blog_images (id, filename, mime_type, data, size_bytes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, filename, mime_type, data, size_bytes, created_at`,
      [id, filename, mimeType, cleanBase64, sizeBytes]
    );
    return rows[0];
  }

  const db = readLocalDb();
  const rec: BlogImageRecord = {
    id,
    filename,
    mime_type: mimeType,
    data: cleanBase64,
    size_bytes: sizeBytes,
    created_at: new Date().toISOString(),
  };
  db.images.push(rec);
  writeLocalDb(db);
  return rec;
}

export async function getBlogImage(id: string): Promise<BlogImageRecord | null> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema();
    const { rows } = await pool.query<BlogImageRecord>(
      `SELECT id, filename, mime_type, data, size_bytes, created_at FROM blog_images WHERE id = $1 LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  }

  const db = readLocalDb();
  return db.images.find((img) => img.id === id) || null;
}
