import { save, load } from '../lib/store.js';
import { checkPassword } from '../lib/auth.js';

const PATH = 'data/state.json';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'no-store');
      const r = await load(PATH);
      if (!r || !r.stream) return res.status(404).json({ error: 'Belum ada data tersimpan' });
      const text = await new Response(r.stream).text();
      return res.status(200).json(JSON.parse(text));
    }
    if (req.method === 'POST') {
      const { password, state } = req.body || {};
      if (!checkPassword(password)) return res.status(401).json({ error: 'Kata sandi salah' });
      if (!state || !Array.isArray(state.products) || typeof state.shop !== 'object')
        return res.status(400).json({ error: 'Data tidak valid' });
      const body = JSON.stringify(state);
      if (body.length > 2_000_000) return res.status(413).json({ error: 'Data terlalu besar' });
      await save(PATH, body, 'application/json');
      return res.status(200).json({ ok: true });
    }
    res.status(405).end();
  } catch (e) {
    console.error('data error', e);
    res.status(500).json({ error: 'Server error: ' + (e && e.message ? e.message : 'unknown') });
  }
}
