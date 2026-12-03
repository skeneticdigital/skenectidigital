import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  clearSessionCookie,
  getAdminCredentials,
  getAuthenticatedAdmin,
  readJsonBody,
  sendJson,
  setSessionCookie,
  signSessionToken,
} from './_lib/auth.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (method === 'GET') {
    const admin = getAuthenticatedAdmin(req);
    sendJson(res, 200, {
      ok: true,
      authenticated: Boolean(admin),
      admin: admin ? { email: admin.email } : null,
    });
    return;
  }

  if (method === 'POST') {
    try {
      const body = await readJsonBody<{ email?: string; password?: string }>(req);
      const email = (body.email || '').trim().toLowerCase();
      const password = (body.password || '').trim();
      const creds = getAdminCredentials();

      if (!email || !password) {
        sendJson(res, 400, { ok: false, error: 'Email and password are required.' });
        return;
      }

      if (email !== creds.email || !creds.passwords.includes(password)) {
        sendJson(res, 401, { ok: false, error: 'Invalid admin email or password.' });
        return;
      }

      const token = signSessionToken(email);
      setSessionCookie(res, token);
      sendJson(res, 200, {
        ok: true,
        admin: { email },
        token,
      });
    } catch {
      sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
    }
    return;
  }

  if (method === 'DELETE') {
    clearSessionCookie(res);
    sendJson(res, 200, { ok: true, message: 'Signed out successfully.' });
    return;
  }

  sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
}
