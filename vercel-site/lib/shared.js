// Shared helpers for all Vercel Functions.
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   ADMIN_PASSWORD   your admin login password
//   SESSION_SECRET   any long random string (recommended)
// Stores (Vercel > Storage): Upstash Redis (content, feedback, survey) and Blob (uploaded files).

const enc = new TextEncoder();

export const env = (k) => process.env[k];

export async function db() {
  if (globalThis.__DB) return globalThis.__DB; // used by tests
  const url = env('UPSTASH_REDIS_REST_URL') || env('KV_REST_API_URL');
  const token = env('UPSTASH_REDIS_REST_TOKEN') || env('KV_REST_API_TOKEN');
  if (!url || !token) throw new Error('not_configured');
  if (!globalThis.__REDIS) {
    const { Redis } = await import('@upstash/redis');
    globalThis.__REDIS = new Redis({ url, token });
  }
  return globalThis.__REDIS;
}

export function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

// Wrap a handler so a missing store or a crash returns clean JSON instead of a Vercel error page.
export const safe = (fn) => async (request) => {
  try {
    return await fn(request);
  } catch (e) {
    if (e && e.message === 'not_configured') return json({ error: 'not_configured' }, 503);
    console.error(e);
    return json({ error: 'server_error' }, 500);
  }
};

export const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', enc.encode(t)));

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}

function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function passwordOk(given) {
  const pw = env('ADMIN_PASSWORD');
  if (!pw || typeof given !== 'string') return false;
  return same(await sha('pw:' + given), await sha('pw:' + pw));
}

const secret = () => env('SESSION_SECRET') || env('ADMIN_PASSWORD') || '';
const COOKIE = 'an_admin';
const TTL = 12 * 60 * 60; // 12 hours

export async function makeCookie() {
  const exp = Date.now() + TTL * 1000;
  return `${COOKIE}=${exp}.${await hmac(secret(), 'admin.' + exp)}; Path=/; Max-Age=${TTL}; HttpOnly; Secure; SameSite=Strict`;
}
export const clearCookie = () => `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`;

export async function isAdmin(req) {
  if (!secret()) return false;
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + COOKIE + '=(\\d+)\\.([a-f0-9]+)'));
  if (!m || Number(m[1]) < Date.now()) return false;
  return same(m[2], await hmac(secret(), 'admin.' + m[1]));
}

export const clientIp = (req) =>
  (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';

// true = caller is over the limit
export async function limited(store, key, max, seconds) {
  const k = 'rl:' + key;
  const n = await store.incr(k);
  if (n === 1) await store.expire(k, seconds);
  return n > max;
}

export async function loadContent(store, key, fallback) {
  const v = await store.get(key).catch(() => null);
  return v || fallback;
}
export async function getSettings(store) {
  const v = await store.get('settings').catch(() => null);
  return { autoApprove: true, ...(v || {}) };
}
export async function getFeedback(store) {
  const v = await store.get('feedback').catch(() => null);
  return Array.isArray(v) ? v : [];
}
export const clean = (v, max) =>
  String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

// File types the admin may upload (images are resized in the browser first).
export const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  'application/pdf',
  'video/mp4', 'video/webm', 'video/quicktime',
  'audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/ogg',
  'text/plain', 'text/csv', 'text/markdown', 'application/json',
  'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];
