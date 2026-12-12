import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionCookieName, getSessionCookieOptions, verifySession } from '../../../lib/session';
import { getLoginIp } from '../../../lib/rateLimit';
import { logAuthEvent } from '../../../lib/authAudit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  const valid = await verifySession(token);
  if (!valid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const ip = getLoginIp(request);
  const userAgent = (request.headers.get('user-agent') || '').trim().slice(0, 200);
  await logAuthEvent({ time: new Date().toISOString(), event: 'logout', ip, userAgent });

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), '', { ...getSessionCookieOptions(), maxAge: 0 });
  return response;
}
