import { cookies } from 'next/headers';

// The session is a signed cookie: "<expiry>.<signature>".
// The signature is an HMAC of the expiry, keyed with ADMIN_PASSWORD_HASH,
// so the only secret needed in the env file is the password hash itself.
// Changing the password (a new hash) logs everyone out.

export const SESSION_SECONDS = 24 * 60 * 60; // one day

const encoder = new TextEncoder();

export function getSessionCookieName() {
  return process.env.NODE_ENV === 'production' ? '__Host-admin_session' : 'admin_session';
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    // "lax" (not "strict") so the GitHub sign-in redirect used by Keystatic still carries the cookie.
    sameSite: 'lax',
    path: '/',
  };
}

async function sign(value) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(process.env.ADMIN_PASSWORD_HASH),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(value));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function createSession() {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expires}.${await sign(String(expires))}`;
}

export async function verifySession(token) {
  if (!token || !process.env.ADMIN_PASSWORD_HASH) return false;
  const [expires, signature] = token.split('.');
  if (!/^\d+$/.test(expires || '') || !signature) return false;
  if (Number(expires) < Math.floor(Date.now() / 1000)) return false;

  const expected = await sign(expires);
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

export async function isAdmin() {
  const cookieStore = await cookies();
  return verifySession(cookieStore.get(getSessionCookieName())?.value);
}
