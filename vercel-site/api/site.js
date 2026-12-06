import { db, json, loadContent, safe } from '../lib/shared.js';
import { defaults } from '../lib/defaults.js';

// Public: serves /site.json (rewritten in vercel.json). Falls back to the bundled defaults.
export const GET = safe(async () => {
  let store = null;
  try { store = await db(); } catch (e) {}
  if (!store) return json(defaults.site);
  return json(await loadContent(store, 'site', defaults.site));
});
