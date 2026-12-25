// api/admin/r2.js – returns a short-lived presigned upload URL for Cloudflare R2.
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env, json, isAdmin, safe } from '../../lib/shared.js';

let s3;
const client = () =>
  (s3 ||= new S3Client({
    region: 'auto',
    endpoint: `https://${env('R2_ACCOUNT_ID')}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: env('R2_ACCESS_KEY_ID'), secretAccessKey: env('R2_SECRET_ACCESS_KEY') },
    // newer SDK versions add checksum params that R2 rejects on presigned URLs
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  }));

async function handler(req) {
  if (!(await isAdmin(req))) return json({ error: 'unauthorized' }, 401);
  if (req.headers.get('x-admin') !== '1') return json({ error: 'bad_request' }, 400);
  for (const k of ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET', 'R2_PUBLIC_URL'])
    if (!env(k)) return json({ error: 'missing_env_' + k }, 503);

  let b = {};
  try { b = await req.json(); } catch (e) {}
  const name = String(b.name || 'file').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(0, 80) || 'file';
  const contentType = String(b.type || 'application/octet-stream');
  const key = 'uploads/' + Date.now().toString(36) + '-' + name;

  const uploadUrl = await getSignedUrl(
    client(),
    new PutObjectCommand({ Bucket: env('R2_BUCKET'), Key: key, ContentType: contentType }),
    { expiresIn: 3600 }
  );
  return json({ uploadUrl, url: env('R2_PUBLIC_URL').replace(/\/$/, '') + '/' + key });
}

export const POST = safe(handler);