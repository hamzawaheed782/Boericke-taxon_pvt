import { timingSafeEqual, createHash } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { createSession, getSessionCookieName, getSessionCookieOptions } from '../../../lib/session';
import { getLoginIp, checkLoginLimit, recordLoginFailure, resetIpLimit } from '../../../lib/rateLimit';
import { logAuthEvent, hasSeenIp, rememberIp, resetIpFailure, sendLoginAlert } from '../../../lib/authAudit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DUMMY_HASH = '$2b$12$C6UzMDM.i2sYoxwWJxjynM1LkqhDWXnCzZqzPzZJrNw4x0QeLkWq';

function validOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const originUrl = new URL(origin);
    const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').split(',')[0].trim();
    const protocol = request.headers.get('x-forwarded-proto') || originUrl.protocol.slice(0, -1);
    return originUrl.host === host && originUrl.protocol === `${protocol}:`;
  } catch {
    return false;
  }
}

function emailDigest(email) {
  return createHash('sha256').update(email.normalize('NFKC').toLowerCase()).digest();
}

export async function POST(request) {
  const ip = getLoginIp(request);
  const userAgent = (request.headers.get('user-agent') || '').trim().slice(0, 200);

  if (!validOrigin(request)) {
    await logAuthEvent({ time: new Date().toISOString(), event: 'login-failure', ip, userAgent, emailAttempted: '' });
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 403 });
  }

  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }
  if (!body || typeof body.email !== 'string' || typeof body.password !== 'string' || body.email.length > 254 || body.password.length > 200) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const emailAttempted = body.email.trim().slice(0, 254);
  const limit = await checkLoginLimit(ip, emailAttempted);
  if (!limit.allowed) {
    await logAuthEvent({ time: new Date().toISOString(), event: 'rate-limit-hit', ip, userAgent, emailAttempted });
    await new Promise((resolve) => setTimeout(resolve, 400));
    const response = NextResponse.json({ error: 'Invalid email or password' }, { status: 429 });
    response.headers.set('Retry-After', String(limit.retryAfter || 60));
    return response;
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const hashB64 = process.env.ADMIN_PASSWORD_HASH_B64;
  const secret = process.env.SESSION_SECRET;
  if (!adminEmail || !hashB64 || !secret || secret.length < 32) {
    console.error(JSON.stringify({ time: new Date().toISOString(), event: 'server-error', detail: 'Admin authentication environment is missing or invalid' }));
    await logAuthEvent({ time: new Date().toISOString(), event: 'login-failure', ip, userAgent, emailAttempted });
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  let passwordHash;
  try { passwordHash = Buffer.from(hashB64, 'base64').toString('utf8'); } catch { passwordHash = ''; }
  const emailMatches = timingSafeEqual(emailDigest(emailAttempted), emailDigest(adminEmail));
  const passwordMatches = await bcrypt.compare(body.password, emailMatches ? passwordHash : DUMMY_HASH).catch(() => false);

  if (!emailMatches || !passwordMatches) {
    await recordLoginFailure(ip, emailAttempted);
    await logAuthEvent({ time: new Date().toISOString(), event: 'login-failure', ip, userAgent, emailAttempted });
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const adminHash = createHash('sha256').update(adminEmail.normalize('NFKC').toLowerCase()).digest('hex').slice(0, 16);
  const token = await createSession(adminHash);
  await resetIpLimit(ip);
  await resetIpFailure(ip);
  const isNewIp = !(await hasSeenIp(ip));
  await rememberIp(ip);
  await logAuthEvent({ time: new Date().toISOString(), event: 'login-success', ip, userAgent });
  if (isNewIp) await sendLoginAlert(ip);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), token, { ...getSessionCookieOptions(), maxAge: 8 * 60 * 60 });
  return response;
}
