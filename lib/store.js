import { put, get } from '@vercel/blob';

// Bisa jalan dengan Blob store Private maupun Public.
let mode = null;
const order = () => (mode ? [mode, mode === 'private' ? 'public' : 'private'] : ['private', 'public']);

export async function save(pathname, body, contentType) {
  let lastErr;
  for (const access of order()) {
    try {
      const r = await put(pathname, body, { access, contentType, allowOverwrite: true, addRandomSuffix: false, cacheControlMaxAge: 60 });
      mode = access;
      return r;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

export async function load(pathname) {
  let lastErr;
  for (const access of order()) {
    try {
      const r = await get(pathname, { access, useCache: false });
      mode = access;
      return r; // null kalau belum ada
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
