import { randomBytes } from 'node:crypto';
import { save } from '../lib/store.js';
import { checkPassword } from '../lib/auth.js';

export const config = { api: { bodyParser: { sizeLimit: '4mb' } } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { password, data } = req.body || {};
    if (!checkPassword(password)) return res.status(401).json({ error: 'Kata sandi salah' });
    const buf = Buffer.from(String(data || ''), 'base64');
    const isJpeg = buf[0] === 0xff && buf[1] === 0xd8;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50;
    if (!isJpeg && !isPng) return res.status(400).json({ error: 'Hanya JPG/PNG' });
    const name = `foto/${Date.now()}-${randomBytes(4).toString('hex')}.${isPng ? 'png' : 'jpg'}`;
    await save(name, buf, isPng ? 'image/png' : 'image/jpeg');
    res.status(200).json({ url: '/api/img?p=' + encodeURIComponent(name) });
  } catch (e) {
    console.error('upload error', e);
    res.status(500).json({ error: 'Upload gagal: ' + (e && e.message ? e.message : 'unknown') });
  }
}
