import { NextResponse } from 'next/server';
import { verifyCredentials } from '../../../lib/credentials';
import { COOKIE_NAME, ABSOLUTE_SECONDS, cookieOptions, createSessionToken } from '../../../lib/session';
import { checkLoginAllowed, clearFailures, limiterAvailable, recordFailure } from '../../../lib/rateLimit';
import { alertIfNewIp, logEvent } from '../../../lib/audit';
import { getClientIp, isSameOrigin } from '../../../lib/requestInfo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body, status = 200, headers = {}) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request) {
  if (!isSameOrigin(request)) return json({ error: 'Forbidden' }, 403);

  // Fail closed: without a working rate limiter in production, nobody can log in.
  if (!limiterAvailable()) {
    console.error('[admin-auth] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are required in production. Login refused.');
    return json({ error: 'Login is temporarily unavailable.' }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!email || !password || email.length > 254 || password.length > 200) {
    return json({ error: 'Invalid request' }, 400);
  }

  const ip = getClientIp(request);

  // Check the limit BEFORE the (slow) password check.
  const gate = await checkLoginAllowed(ip, email);
  if (!gate.allowed) {
    await logEvent('login_rate_limited', request);
    return json({ error: 'Too many failed attempts. Please try again later.' }, 429, {
      'Retry-After': String(gate.retryAfter),
    });
  }

  const valid = await verifyCredentials(email, password);
  if (!valid) {
    await recordFailure(ip, email);
    await logEvent('login_failed', request, { emailAttempted: email.slice(0, 100) });
    await sleep(400);
    return json({ error: 'Invalid email or password' }, 401);
  }

  await clearFailures(ip);
  const token = await createSessionToken();
  const response = json({ ok: true });
  response.cookies.set(COOKIE_NAME, token, cookieOptions(ABSOLUTE_SECONDS));
  const entry = await logEvent('login_success', request);
  await alertIfNewIp(entry);
  return response;
}
