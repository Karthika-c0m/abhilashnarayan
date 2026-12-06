# Portfolio on Vercel (with admin)

```
public/index.html, admin.html, robots.txt   the site and the admin page (/admin.html)
api/                                         backend functions (feedback, survey, works/site JSON, admin)
lib/                                         shared code + your starting content (lib/defaults.js)
vercel.json                                  settings, rewrites, headers
```

## Deploy

1. Push this folder to a GitHub repo (replace the old Netlify files; delete `netlify/`, `netlify.toml`, `_headers`).
2. Vercel > **Add New > Project** > import the repo. Framework: **Other**. Leave build settings empty (vercel.json sets them).
3. **Storage** tab of the project:
   - **Create > Blob** (for uploaded files). Adds `BLOB_READ_WRITE_TOKEN`.
   - **Marketplace > Upstash Redis** (free plan) for content, feedback and survey. Adds `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_*`; both work).
4. **Settings > Environment Variables**: add `ADMIN_PASSWORD` (12+ characters) and `SESSION_SECRET` (long random string).
5. **Deployments > Redeploy** so the variables take effect.
6. Open `https://your-site.vercel.app/admin.html` and sign in.

## Moving from Netlify

- Old admin: **Backup > Download backup**. New admin: **Backup > Restore from file**. This brings over works, crafts, experience.
- Feedback and survey answers, and images uploaded on Netlify (`/img/...`), do not transfer. Re-upload images; re-add anything important.

## Uploads

- Images are resized in the browser (1600 px WebP) and sent through the function.
- PDFs and other files (up to 100 MB) go straight from the browser to Vercel Blob, with a progress readout. Files of 4 MB or less fall back to the function if the direct route fails.
- The admin page loads the Blob upload library from esm.sh (`BLOB_SDK` near the top of the upload code in admin.html). You can pin an exact version there.

## Local test

```
npm install
npx vercel link && npx vercel env pull .env.local
npx vercel dev
```
