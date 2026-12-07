// api/admin/r2.js  (Vercel serverless route) – hands the browser a short-lived upload link for Cloudflare R2.
// The file itself goes browser -> R2 directly, so Vercel's 4.5 MB request limit never applies.
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

// Admin check: reuses your existing login. admin.html signs in with a password and keeps a session cookie,
// and /api/admin/me already says whether that cookie is valid. We forward the visitor's cookie to it.
// Fails closed: anything other than a clean 200 from /api/admin/me means "not admin".
const SITE = (process.env.SITE_ORIGIN || 'https://an-creative-nu.vercel.app').replace(/\/$/, '');

async function isAdmin(req) {
  try {
    if (req.headers['x-admin'] !== '1') return false; // same header admin.html sends on every POST
    const cookie = req.headers['cookie'];
    if (!cookie) return false;
    const r = await fetch(SITE + '/api/admin/me', { headers: { cookie } });
    return r.ok;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  try {
    if (!(await isAdmin(req))) return res.status(401).json({ error: 'unauthorized' });
    const { name, type } = req.body || {};
    const safe = String(name || 'file').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(0, 80) || 'file';
    const key = 'uploads/' + Date.now().toString(36) + '-' + safe;
    const contentType = String(type || 'application/octet-stream');
    const uploadUrl = await getSignedUrl(
      s3,
      new PutObjectCommand({ Bucket: process.env.R2_BUCKET, Key: key, ContentType: contentType }),
      { expiresIn: 3600 }
    );
    res.status(200).json({ uploadUrl, url: process.env.R2_PUBLIC_URL.replace(/\/$/, '') + '/' + key });
  } catch (e) {
    res.status(400).json({ error: String(e.message || e) });
  }
}
