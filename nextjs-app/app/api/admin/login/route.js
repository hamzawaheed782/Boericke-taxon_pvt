import { NextResponse } from 'next/server';
import { verifyPassword } from '../../../lib/password';
import { createSession, getSessionCookieName, getSessionCookieOptions, SESSION_SECONDS } from '../../../lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (!storedHash) {
    console.error('ADMIN_PASSWORD_HASH is not set. Run scripts/hash-password.mjs and add it to the env file.');
    return NextResponse.json({ error: 'Admin login is not configured' }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!password || password.length > 200 || !(await verifyPassword(password, storedHash))) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), await createSession(), { ...getSessionCookieOptions(), maxAge: SESSION_SECONDS });
  return response;
}
