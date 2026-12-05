import { timingSafeEqual, createHash } from 'node:crypto';

const h = (s) => createHash('sha256').update(String(s ?? '')).digest();

export function checkPassword(password) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  return timingSafeEqual(h(password), h(real));
}
