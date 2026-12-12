import { SignJWT, jwtVerify } from 'jose';

const ABSOLUTE_TTL_SECONDS = 8 * 60 * 60;
const IDLE_TTL_SECONDS = 30 * 60;
const SLIDE_AFTER_SECONDS = 5 * 60;

export function getSessionCookieName() {
  return process.env.NODE_ENV === 'production' ? '__Host-admin_session' : 'admin_session';
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  };
}

function secretBytes() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

export async function createSession(adminEmailHash) {
  const secret = secretBytes();
  if (!secret) throw new Error('SESSION_SECRET is missing or too short');
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({ sub: adminEmailHash || 'admin', lat: now })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt(now)
    .setExpirationTime(now + ABSOLUTE_TTL_SECONDS)
    .sign(secret);
}

export async function verifySession(token) {
  const secret = secretBytes();
  if (!token || !secret) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || !payload.iat || !payload.lat) return null;
    if (now - payload.lat > IDLE_TTL_SECONDS) return null;
    return {
      payload,
      shouldRefresh: now - payload.lat > SLIDE_AFTER_SECONDS,
      now,
    };
  } catch {
    return null;
  }
}

export async function refreshSession(payload) {
  const secret = secretBytes();
  if (!secret || !payload.exp) throw new Error('Cannot refresh session');
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({ sub: payload.sub || 'admin', lat: now })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt(payload.iat)
    .setExpirationTime(payload.exp)
    .sign(secret);
}
