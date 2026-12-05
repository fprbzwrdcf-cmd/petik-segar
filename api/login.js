import { checkPassword } from '../lib/auth.js';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.ADMIN_PASSWORD) return res.status(500).json({ error: 'ADMIN_PASSWORD belum diatur' });
  if (!checkPassword(req.body?.password)) return res.status(401).json({ error: 'Kata sandi salah' });
  res.status(200).json({ ok: true });
}
