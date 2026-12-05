import { load } from '../lib/store.js';

export default async function handler(req, res) {
  const p = String(req.query.p || '');
  if (!/^foto\/[\w.-]+\.(jpg|png)$/.test(p)) return res.status(400).end();
  try {
    const r = await load(p);
    if (!r || !r.stream) return res.status(404).end();
    const buf = Buffer.from(await new Response(r.stream).arrayBuffer());
    res.setHeader('Content-Type', p.endsWith('.png') ? 'image/png' : 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
    res.status(200).send(buf);
  } catch (e) {
    res.status(500).end();
  }
}
