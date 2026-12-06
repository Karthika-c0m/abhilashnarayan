import { db, json, loadContent, safe } from '../lib/shared.js';
import { defaults } from '../lib/defaults.js';

// Public: serves /works.json (rewritten in vercel.json). Falls back to the bundled defaults.
export const GET = safe(async () => {
  let store = null;
  try { store = await db(); } catch (e) {}
  if (!store) return json(defaults.works);
  return json(await loadContent(store, 'works', defaults.works));
});
