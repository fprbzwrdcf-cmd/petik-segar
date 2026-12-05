import { put, list, del } from '@vercel/blob';
import { checkPassword } from '../lib/auth.js';

const PREFIX = 'data/state-';

async function latest() {
  const { blobs } = await list({ prefix: PREFIX });
  blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  return blobs;
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'no-store');
      const blobs = await latest();
      if (!blobs.length) return res.status(404).json({ error: 'Belum ada data tersimpan' });
      const r = await fetch(blobs[0].url, { cache: 'no-store' });
      return res.status(200).json(await r.json());
    }
    if (req.method === 'POST') {
      const { password, state } = req.body || {};
      if (!checkPassword(password)) return res.status(401).json({ error: 'Kata sandi salah' });
      if (!state || !Array.isArray(state.products) || typeof state.shop !== 'object')
        return res.status(400).json({ error: 'Data tidak valid' });
      const body = JSON.stringify(state);
      if (body.length > 2_000_000) return res.status(413).json({ error: 'Data terlalu besar' });
      await put(`${PREFIX}${Date.now()}.json`, body, {
        access: 'public', contentType: 'application/json', addRandomSuffix: true,
      });
      // simpan 10 versi terakhir, hapus sisanya
      const blobs = await latest();
      const old = blobs.slice(10).map((b) => b.url);
      if (old.length) await del(old);
      return res.status(200).json({ ok: true });
    }
    res.status(405).end();
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
}
