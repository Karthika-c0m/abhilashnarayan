import {
  db, env, json, passwordOk, makeCookie, clearCookie, isAdmin, clientIp, limited,
  loadContent, getSettings, getFeedback, clean, safe, ALLOWED_TYPES,
} from '../../lib/shared.js';
import { defaults } from '../../lib/defaults.js';

const SERVER_MAX = 4 * 1024 * 1024;      // Vercel functions accept ~4.5 MB request bodies
const DIRECT_MAX = 100 * 1024 * 1024;    // browser -> Blob direct uploads

// One handler for every /api/admin/* route.
async function handler(req) {
  const route = new URL(req.url).pathname.replace(/^\/api\/admin\/?/, '').replace(/\/$/, '');
  const method = req.method;

  if (!env('ADMIN_PASSWORD')) return json({ error: 'not_configured' }, 503);

  // ---- login / logout (no session needed) ----
  if (route === 'login' && method === 'POST') {
    const store = await db();
    if (await limited(store, 'login:' + clientIp(req), 8, 900)) return json({ error: 'too_many_attempts' }, 429);
    let b = {};
    try { b = await req.json(); } catch (e) {}
    if (!(await passwordOk(b.password))) {
      await new Promise((r) => setTimeout(r, 600));
      return json({ error: 'wrong_password' }, 401);
    }
    return json({ ok: true }, 200, { 'Set-Cookie': await makeCookie() });
  }
  if (route === 'logout' && method === 'POST') return json({ ok: true }, 200, { 'Set-Cookie': clearCookie() });

  // ---- direct browser -> Blob uploads (any size up to DIRECT_MAX) ----
  // Vercel calls this route itself when an upload finishes (no cookie), so the session check
  // applies only to token requests; the finish callback is verified by its signature.
  if (route === 'blob' && method === 'POST') {
    let body;
    try { body = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
    if (body && body.type === 'blob.generate-client-token' && !(await isAdmin(req))) return json({ error: 'unauthorized' }, 401);
    const { handleUpload } = await import('@vercel/blob/client');
    try {
      const out = await handleUpload({
        body,
        request: req,
        onBeforeGenerateToken: async (pathname) => {
          if (!/^uploads\/[a-z0-9._-]{1,120}$/.test(pathname)) throw new Error('bad_path');
          return {
            allowedContentTypes: ALLOWED_TYPES,
            maximumSizeInBytes: DIRECT_MAX,
            addRandomSuffix: true,
            cacheControlMaxAge: 31536000,
          };
        },
        onUploadCompleted: async () => {},
      });
      return json(out);
    } catch (e) {
      return json({ error: (e && e.message) || 'upload_failed' }, 400);
    }
  }

  // ---- everything below needs a valid session ----
  if (!(await isAdmin(req))) return json({ error: 'unauthorized' }, 401);
  if (route === 'me') return json({ ok: true });

  // CSRF guard: changing requests must carry a custom header (other websites cannot send it).
  if (method !== 'GET' && req.headers.get('x-admin') !== '1') return json({ error: 'bad_request' }, 400);

  const store = await db();

  if (route === 'content') {
    if (method === 'GET') {
      return json({
        works: await loadContent(store, 'works', defaults.works),
        site: await loadContent(store, 'site', defaults.site),
        settings: await getSettings(store),
      });
    }
    if (method === 'PUT') {
      let b;
      try { b = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
      const { works, site } = b || {};
      if (!works || typeof works !== 'object' || Array.isArray(works)) return json({ error: 'bad_works' }, 400);
      if (!site || !Array.isArray(site.timeline) || !Array.isArray(site.crafts)) return json({ error: 'bad_site' }, 400);
      if (!site.crafts.length) return json({ error: 'need_one_craft' }, 400);
      if (JSON.stringify(works).length > 2_000_000 || JSON.stringify(site).length > 500_000) return json({ error: 'too_large' }, 413);
      await store.set('works', works);
      await store.set('site', site);
      return json({ ok: true });
    }
  }

  if (route === 'settings' && method === 'PUT') {
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const s = { ...(await getSettings(store)), autoApprove: b.autoApprove !== false };
    await store.set('settings', s);
    return json(s);
  }

  // Small files through the function (images after resizing, or a fallback for files <= 4 MB).
  if (route === 'upload' && method === 'POST') {
    const type = (req.headers.get('content-type') || '').split(';')[0].trim();
    if (!ALLOWED_TYPES.includes(type)) return json({ error: 'bad_type' }, 415);
    if ((+req.headers.get('content-length') || 0) > SERVER_MAX) return json({ error: 'too_large' }, 413);
    const buf = await req.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > SERVER_MAX) return json({ error: 'too_large' }, 413);
    let name = '';
    try { name = decodeURIComponent(req.headers.get('x-filename') || ''); } catch (e) {}
    const ext = (name.split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5);
    const base = name.replace(/\.[^.]*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'file';
    const fallbackExt = type === 'image/webp' ? 'webp' : type.split('/')[1].replace(/[^a-z0-9]/g, '').slice(0, 5);
    const { put } = await import('@vercel/blob');
    const blob = await put('uploads/' + base + '.' + (ext || fallbackExt), buf, {
      access: 'public', contentType: type, addRandomSuffix: true, cacheControlMaxAge: 31536000,
    });
    return json({ url: blob.url }, 201);
  }

  if (route === 'feedback') {
    if (method === 'GET') return json({ items: (await getFeedback(store)).sort((a, b) => b.ts - a.ts) });
    let b = {};
    try { b = await req.json(); } catch (e) {}
    const list = await getFeedback(store);
    const i = list.findIndex((x) => x.id === b.id);
    if (i < 0) return json({ error: 'not_found' }, 404);
    if (method === 'DELETE') list.splice(i, 1);
    else if (method === 'PATCH') {
      const x = list[i];
      if (b.status === 'approved' || b.status === 'pending') x.status = b.status;
      if (b.name != null) x.name = clean(b.name, 80) || x.name;
      if (b.role != null) x.role = clean(b.role, 80) || 'Visitor';
      if (b.message != null && clean(b.message, 1200).length >= 10) x.message = clean(b.message, 1200);
      if (b.rating != null && b.rating >= 1 && b.rating <= 5) x.rating = Math.round(b.rating);
    } else return json({ error: 'method' }, 405);
    await store.set('feedback', list);
    return json({ ok: true });
  }

  if (route === 'survey') {
    if (method === 'GET') {
      const all = (await store.hgetall('surveys')) || {};
      return json({ items: Object.values(all).sort((a, b) => b.ts - a.ts) });
    }
    if (method === 'DELETE') {
      let b = {};
      try { b = await req.json(); } catch (e) {}
      const id = String(b.id || '');
      if (!/^\d+-[a-z0-9]+$/.test(id)) return json({ error: 'bad_id' }, 400);
      await store.hdel('surveys', id);
      return json({ ok: true });
    }
  }

  return json({ error: 'not_found' }, 404);
}

const h = safe(handler);
export const GET = h;
export const POST = h;
export const PUT = h;
export const PATCH = h;
export const DELETE = h;
