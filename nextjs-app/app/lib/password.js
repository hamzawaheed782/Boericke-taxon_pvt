import { scrypt, timingSafeEqual } from 'node:crypto';

// ADMIN_PASSWORD_HASH looks like "<salt-hex>:<hash-hex>" (made by scripts/hash-password.mjs).
// It has no "$" characters, so Next.js env loading will not mangle it.

function derive(password, salt) {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (error, key) => (error ? reject(error) : resolve(key)));
  });
}

export async function verifyPassword(password, stored) {
  const [salt, hash] = (stored || '').split(':');
  if (!salt || !hash) return false;
  try {
    const expected = Buffer.from(hash, 'hex');
    const actual = await derive(password, Buffer.from(salt, 'hex'));
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}
