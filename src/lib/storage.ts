import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'property-images';

function getSupabaseUrl(): string | null {
  const explicit = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');

  // Check DATABASE_URL and DIRECT_URL for project reference
  const candidates = [process.env.DATABASE_URL, process.env.DIRECT_URL];
  for (const candidate of candidates) {
    if (!candidate) continue;

    // 1. Supavisor pooler connection string: postgres.[PROJECT-REF]:password@...
    const poolerMatch = candidate.match(/postgres(?:ql)?:\/\/postgres\.([a-z0-9-]+):/i);
    if (poolerMatch) return `https://${poolerMatch[1]}.supabase.co`;

    // 2. Direct database host: @db.[PROJECT-REF].supabase.co
    const directMatch = candidate.match(/@db\.([a-z0-9-]+)\.supabase\.co/i);
    if (directMatch) return `https://${directMatch[1]}.supabase.co`;

    // 3. Generic [PROJECT-REF].supabase.co in connection string
    const hostMatch = candidate.match(/([a-z0-9-]+)\.supabase\.co/i);
    if (hostMatch) return `https://${hostMatch[1]}.supabase.co`;
  }

  return null;
}

function getSupabaseKey(): string | null {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || null;
}

export function isCloudStorageConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseKey());
}

async function createPublicBucket(baseUrl: string, key: string) {
  const res = await fetch(`${baseUrl}/storage/v1/bucket`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      apikey: key,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
  });
  if (!res.ok) {
    // If bucket already exists, ensure it is public so uploaded photographs are accessible to visitors
    await fetch(`${baseUrl}/storage/v1/bucket/${BUCKET}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${key}`,
        apikey: key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ public: true }),
    }).catch(() => {});
  }
}

async function uploadToSupabase(buffer: Buffer, filename: string, contentType: string) {
  const baseUrl = getSupabaseUrl()!;
  const key = getSupabaseKey()!;
  const objectPath = `properties/${filename}`;

  const doUpload = () =>
    fetch(`${baseUrl}/storage/v1/object/${BUCKET}/${objectPath}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        apikey: key,
        'Content-Type': contentType,
        'Cache-Control': 'max-age=31536000',
        'x-upsert': 'true',
      },
      body: new Uint8Array(buffer),
    });

  let res = await doUpload();
  if (!res.ok) {
    const text = await res.text();
    if (/bucket not found/i.test(text)) {
      await createPublicBucket(baseUrl, key);
      res = await doUpload();
      if (!res.ok) throw new Error(`Storage upload failed: ${await res.text()}`);
    } else {
      throw new Error(`Storage upload failed: ${text}`);
    }
  }

  return `${baseUrl}/storage/v1/object/public/${BUCKET}/${objectPath}`;
}

async function uploadToLocalDisk(buffer: Buffer, filename: string) {
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), buffer);
  return `/uploads/${filename}`;
}

export async function uploadImage(buffer: Buffer, filename: string, contentType: string) {
  if (isCloudStorageConfigured()) {
    return uploadToSupabase(buffer, filename, contentType);
  }

  if (process.env.VERCEL) {
    throw new Error(
      'Image storage is not configured. Set SUPABASE_SERVICE_ROLE_KEY (and optionally SUPABASE_URL) in your Vercel environment variables.'
    );
  }

  return uploadToLocalDisk(buffer, filename);
}
