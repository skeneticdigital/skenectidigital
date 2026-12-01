import type { IncomingMessage, ServerResponse } from 'node:http';
import { readJsonBody, requireAdmin, sendJson } from './_lib/auth.ts';
import { createCategory, deleteCategory, listCategories, updateCategory } from './_lib/db.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const url = new URL(req.url || '/', 'http://localhost');

  try {
    if (method === 'GET') {
      const categories = await listCategories();
      sendJson(res, 200, { ok: true, categories });
      return;
    }

    if (method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody<{ name?: string }>(req);
      if (!body.name || !body.name.trim()) {
        sendJson(res, 400, { ok: false, error: 'Category name is required.' });
        return;
      }
      const category = await createCategory(body.name);
      sendJson(res, 201, { ok: true, category });
      return;
    }

    if (method === 'PUT') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody<{ id?: number; name?: string }>(req);
      const id = Number(body.id || url.searchParams.get('id'));
      if (!Number.isInteger(id) || id <= 0 || !body.name?.trim()) {
        sendJson(res, 400, { ok: false, error: 'Valid category ID and name are required.' });
        return;
      }
      const category = await updateCategory(id, body.name);
      if (!category) {
        sendJson(res, 404, { ok: false, error: 'Category not found.' });
        return;
      }
      sendJson(res, 200, { ok: true, category });
      return;
    }

    if (method === 'DELETE') {
      if (!requireAdmin(req, res)) return;
      const id = Number(url.searchParams.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        sendJson(res, 400, { ok: false, error: 'Valid category ID is required.' });
        return;
      }
      const deleted = await deleteCategory(id);
      if (!deleted) {
        sendJson(res, 404, { ok: false, error: 'Category not found.' });
        return;
      }
      sendJson(res, 200, { ok: true, message: 'Category deleted.' });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    const status = message.toLowerCase().includes('already') || message.toLowerCase().includes('unique') ? 409 : 500;
    sendJson(res, status, { ok: false, error: message });
  }
}
