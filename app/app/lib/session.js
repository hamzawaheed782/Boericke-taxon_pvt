// Edge-safe session helpers (used by middleware AND server code). No Node-only imports here.
import { SignJWT, jwtVerify } from 'jose';

const isProd = process.env.NODE_ENV === 'production';

// "__Host-" prefix = Secure + Path=/ + no Domain. (Browsers reject it over plain http,
// except on localhost in most browsers. In development the plain name is used.)
export const COOKIE_NAME = isProd ? '__Host-admin_session' : 'admin_session';

export const ABSOLUTE_SECONDS = 8 * 60 * 60; // hard limit: 8 hours after login
export const IDLE_SECONDS = 30 * 60;         // log out after 30 minutes of no admin requests
export const REFRESH_AFTER_SECONDS = 5 * 60; // refresh the "last activity" claim at most every 5 min

// "lax" (not "strict") on purpose: Keystatic's GitHub login returns to this site from
// github.com. Browsers do not send SameSite=Strict cookies on that cross-site return
// navigation, which would force a second login. Lax still blocks cross-site POST/XHR;
// every state-changing admin route also checks the Origin header.
const SAME_SITE = 'lax';

const now = () => Math.floor(Date.now() / 1000);

function secretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null; // fail closed
  return new TextEncoder().encode(secret);
}

export const sessionConfigured = () => secretKey() !== null;

export async function createSessionToken() {
  const key = secretKey();
  if (!key) throw new Error('SESSION_SECRET is missing or shorter than 32 characters');
  const t = now();
  return new SignJWT({ lat: t })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject('admin')
    .setIssuedAt(t)
    .setExpirationTime(t + ABSOLUTE_SECONDS)
    .sign(key);
}

export async function verifySessionToken(token) {
  const key = secretKey();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ['HS256'] });
    if (payload.sub !== 'admin' || typeof payload.lat !== 'number') return null;
    if (now() - payload.lat > IDLE_SECONDS) return null; // idle timeout
    return payload;
  } catch {
    return null; // bad signature, expired, malformed
  }
}

export const needsRefresh = (payload) => now() - payload.lat > REFRESH_AFTER_SECONDS;
export const remainingSeconds = (payload) => Math.max(0, payload.exp - now());

// Same absolute expiry as the original login; only the "last activity" claim moves forward.
export async function refreshedToken(payload) {
  const key = secretKey();
  if (!key) throw new Error('SESSION_SECRET is missing or shorter than 32 characters');
  return new SignJWT({ lat: now() })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject('admin')
    .setIssuedAt(payload.iat)
    .setExpirationTime(payload.exp)
    .sign(key);
}

export const cookieOptions = (maxAge) => ({
  httpOnly: true,
  secure: isProd,
  sameSite: SAME_SITE,
  path: '/',
  maxAge,
});

// Only same-site paths under /admin or /keystatic are allowed as a post-login target
// (prevents open redirects such as ?next=https://evil.com or ?next=//evil.com).
export function safeNextPath(value) {
  if (typeof value !== 'string') return '/admin';
  return /^\/(admin|keystatic)(?:[/?#][^\s\\]*)?$/.test(value) ? value : '/admin';
}
