import { NextResponse } from 'next/server';
import { getSessionCookieName, getSessionCookieOptions } from '../../../lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), '', { ...getSessionCookieOptions(), maxAge: 0 });
  return response;
}
