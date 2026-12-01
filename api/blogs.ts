import type { IncomingMessage, ServerResponse } from 'node:http';
import { getAuthenticatedAdmin, readJsonBody, requireAdmin, sendJson } from './_lib/auth.ts';
import {
  createBlog,
  deleteBlog,
  getBlogById,
  getBlogBySlug,
  incrementBlogViews,
  listBlogs,
  updateBlog,
  type CreateOrUpdateBlogInput,
} from './_lib/db.ts';

function getQueryParams(req: IncomingMessage): URLSearchParams {
  const url = new URL(req.url || '/', 'http://localhost');
  return url.searchParams;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const params = getQueryParams(req);

  try {
    if (method === 'GET') {
      const slug = params.get('slug');
      const idParam = params.get('id');
      const allParam = params.get('all');

      if (idParam) {
        if (!requireAdmin(req, res)) return;
        const id = Number(idParam);
        if (!Number.isInteger(id) || id <= 0) {
          sendJson(res, 400, { ok: false, error: 'Invalid blog ID.' });
          return;
        }
        const blog = await getBlogById(id);
        if (!blog) {
          sendJson(res, 404, { ok: false, error: 'Blog not found.' });
          return;
        }
        sendJson(res, 200, { ok: true, blog });
        return;
      }

      if (slug) {
        const isPreview = params.get('preview') === '1' && Boolean(getAuthenticatedAdmin(req));
        const blog = await getBlogBySlug(slug, isPreview);
        if (!blog) {
          sendJson(res, 404, { ok: false, error: 'Blog article not found.' });
          return;
        }

        // Fetch up to 3 related published blogs
        const relatedRes = await listBlogs({
          publishedOnly: true,
          category: blog.category_slug || '',
          limit: 4,
        });
        let related = relatedRes.blogs.filter((b) => b.id !== blog.id).slice(0, 3);
        if (related.length < 3) {
          const fallbackRes = await listBlogs({ publishedOnly: true, limit: 6 });
          for (const candidate of fallbackRes.blogs) {
            if (candidate.id !== blog.id && !related.some((r) => r.id === candidate.id)) {
              related.push(candidate);
            }
            if (related.length >= 3) break;
          }
        }

        sendJson(res, 200, { ok: true, blog, related });
        return;
      }

      const publishedOnly = allParam !== '1';
      if (!publishedOnly && !requireAdmin(req, res)) return;

      const category = params.get('category') || '';
      const search = params.get('search') || '';
      const sort = params.get('sort') === 'oldest' ? 'oldest' : 'latest';
      const page = Math.max(1, Number(params.get('page') || 1));
      const limit = Math.min(100, Math.max(1, Number(params.get('limit') || 50)));

      const result = await listBlogs({
        publishedOnly,
        category,
        search,
        sort,
        page,
        limit,
      });

      sendJson(res, 200, { ok: true, ...result });
      return;
    }

    if (method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody<CreateOrUpdateBlogInput>(req);
      if (!body.title || !body.title.trim()) {
        sendJson(res, 400, { ok: false, error: 'Blog title is required.' });
        return;
      }
      const blog = await createBlog(body);
      sendJson(res, 201, { ok: true, blog });
      return;
    }

    if (method === 'PUT') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody<CreateOrUpdateBlogInput & { id?: number }>(req);
      const id = Number(body.id || params.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        sendJson(res, 400, { ok: false, error: 'Valid blog ID is required.' });
        return;
      }
      const blog = await updateBlog(id, body);
      if (!blog) {
        sendJson(res, 404, { ok: false, error: 'Blog not found.' });
        return;
      }
      sendJson(res, 200, { ok: true, blog });
      return;
    }

    if (method === 'PATCH') {
      const body = await readJsonBody<{ action?: string; id?: number; slug?: string }>(req);

      if (body.action === 'view' && body.slug) {
        const views = await incrementBlogViews(body.slug);
        sendJson(res, 200, { ok: true, views });
        return;
      }

      if (!requireAdmin(req, res)) return;
      const id = Number(body.id || params.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        sendJson(res, 400, { ok: false, error: 'Valid blog ID is required.' });
        return;
      }

      if (body.action === 'publish') {
        const blog = await updateBlog(id, { status: 'published' });
        sendJson(res, 200, { ok: true, blog });
        return;
      }

      if (body.action === 'unpublish' || body.action === 'draft') {
        const blog = await updateBlog(id, { status: 'draft' });
        sendJson(res, 200, { ok: true, blog });
        return;
      }

      sendJson(res, 400, { ok: false, error: 'Invalid action.' });
      return;
    }

    if (method === 'DELETE') {
      if (!requireAdmin(req, res)) return;
      const id = Number(params.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        sendJson(res, 400, { ok: false, error: 'Valid blog ID is required.' });
        return;
      }
      const deleted = await deleteBlog(id);
      if (!deleted) {
        sendJson(res, 404, { ok: false, error: 'Blog not found.' });
        return;
      }
      sendJson(res, 200, { ok: true, message: 'Blog deleted successfully.' });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    const status = message.toLowerCase().includes('already exists') || message.toLowerCase().includes('unique') ? 409 : 500;
    sendJson(res, status, { ok: false, error: message });
  }
}
