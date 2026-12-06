import { db, json, clientIp, limited, getSettings, getFeedback, clean, safe } from '../lib/shared.js';

// Public: approved feedback (GET) and submitting feedback (POST).
export const GET = safe(async () => {
  const store = await db();
  const items = (await getFeedback(store))
    .filter((x) => x.status === 'approved')
    .sort((a, b) => b.ts - a.ts)
    .map(({ id, name, role, rating, message }) => ({ id, name, role, rating, message }));
  return json({ items });
});

export const POST = safe(async (req) => {
  const store = await db();
  let b;
  try { b = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
  if (b && b.hp) return json({ ok: true }, 201); // honeypot: pretend success

  const name = clean(b.name, 80), message = clean(b.message, 1200);
  const role = clean(b.role, 80) || 'Visitor', email = clean(b.email, 120), rating = Math.round(Number(b.rating));
  if (!name || message.length < 10 || !(rating >= 1 && rating <= 5)) return json({ error: 'invalid' }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'invalid_email' }, 400);
  if (await limited(store, 'fb:' + clientIp(req), 5, 600)) return json({ error: 'rate_limited' }, 429);

  const settings = await getSettings(store);
  const list = await getFeedback(store);
  list.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name, role, rating, message, email,
    status: settings.autoApprove ? 'approved' : 'pending',
    ts: Date.now(),
  });
  await store.set('feedback', list.slice(-1000));
  return json({ ok: true }, 201);
});
