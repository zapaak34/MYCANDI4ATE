import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifySignature(raw, header, secret) {
  if (!secret) return false;
  const expected = 'sha256=' + createHmac('sha256', secret).update(raw).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(String(header || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}
