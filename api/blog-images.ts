import type { IncomingMessage, ServerResponse } from 'node:http';
import { readJsonBody, requireAdmin, sendJson } from './_lib/auth.ts';
import { getBlogImage, saveBlogImage } from './_lib/db.ts';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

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
      const id = (url.searchParams.get('id') || '').trim();
      if (!id) {
        sendJson(res, 400, { ok: false, error: 'Image ID is required.' });
        return;
      }
      const img = await getBlogImage(id);
      if (!img) {
        sendJson(res, 404, { ok: false, error: 'Image not found.' });
        return;
      }

      const buf = Buffer.from(img.data, 'base64');
      res.statusCode = 200;
      res.setHeader('Content-Type', img.mime_type);
      res.setHeader('Content-Length', String(buf.length));
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.end(buf);
      return;
    }

    if (method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody<{
        filename?: string;
        mimeType?: string;
        dataBase64?: string;
      }>(req, 8 * 1024 * 1024);

      const filename = (body.filename || 'image.png').replace(/[^a-zA-Z0-9._-]/g, '_');
      const mimeType = (body.mimeType || '').toLowerCase();
      const dataBase64 = body.dataBase64 || '';

      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        sendJson(res, 400, {
          ok: false,
          error: 'Invalid image type. Only JPG, PNG, WebP, and GIF images are allowed.',
        });
        return;
      }

      const cleanBase64 = dataBase64.replace(/^data:[^;]+;base64,/, '');
      const byteSize = Buffer.byteLength(cleanBase64, 'base64');
      if (byteSize === 0 || byteSize > MAX_IMAGE_BYTES) {
        sendJson(res, 400, {
          ok: false,
          error: 'Image size must be between 1 byte and 5 MB.',
        });
        return;
      }

      const saved = await saveBlogImage(filename, mimeType, cleanBase64);
      sendJson(res, 201, {
        ok: true,
        id: saved.id,
        url: `/api/blog-images?id=${saved.id}`,
        filename: saved.filename,
        size: saved.size_bytes,
      });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Image processing failed.';
    sendJson(res, message === 'PAYLOAD_TOO_LARGE' ? 413 : 500, { ok: false, error: message });
  }
}
