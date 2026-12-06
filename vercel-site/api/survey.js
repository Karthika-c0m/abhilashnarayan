import { db, json, clientIp, limited, clean, safe } from '../lib/shared.js';

// POST /api/survey: public and WRITE-ONLY. Reading happens in /api/admin/survey (admin login).
const SRC = ['Google search', 'Social media', 'A friend or colleague', 'Somewhere else'];
const INTENT = ['Hiring a designer', 'Starting a project', 'Looking for inspiration', 'Just exploring'];
const DEV = ['mobile', 'tablet', 'desktop'];

export const POST = safe(async (req) => {
  const store = await db();

  const origin = req.headers.get('origin'); // same-site only
  if (origin && new URL(origin).host !== new URL(req.url).host) return json({ error: 'forbidden' }, 403);

  const len = +req.headers.get('content-length') || 0;
  if (len > 4096) return json({ error: 'too_large' }, 413);

  let b;
  try { b = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (!b || typeof b !== 'object') return json({ error: 'bad_json' }, 400);
  if (b.hp) return json({ ok: true }); // honeypot

  if (await limited(store, 'sv:' + clientIp(req), 5, 3600)) return json({ error: 'too_many' }, 429);

  const rating = Math.round(+b.rating) || 0;
  const rec = {
    id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
    ts: Date.now(),
    src: SRC.includes(b.src) ? b.src : '',
    intent: INTENT.includes(b.intent) ? b.intent : '',
    rating: rating >= 1 && rating <= 5 ? rating : 0,
    note: clean(b.note, 600),
    email: clean(b.email, 120),
    ref: clean(b.ref, 120),
    path: clean(b.path, 120),
    dev: DEV.includes(b.dev) ? b.dev : '',
    lang: clean(b.lang, 16),
    theme: b.theme === 'light' ? 'light' : 'dark',
    secs: Math.max(0, Math.min(86400, Math.round(+b.secs) || 0)),
  };
  if (!(rec.src || rec.intent || rec.rating || rec.note)) return json({ error: 'empty' }, 400);
  if (rec.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rec.email)) rec.email = '';
  if ((await store.hlen('surveys')) >= 5000) return json({ error: 'full' }, 429);

  await store.hset('surveys', { [rec.id]: rec });
  return json({ ok: true });
});

export const GET = () => json({ error: 'method_not_allowed' }, 405);
