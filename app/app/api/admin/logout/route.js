import { NextResponse } from 'next/server';
import { COOKIE_NAME, cookieOptions } from '../../../lib/session';
import { logEvent } from '../../../lib/audit';
import { isSameOrigin } from '../../../lib/requestInfo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403, headers: { 'Cache-Control': 'no-store' } });
  }
  const response = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  response.cookies.set(COOKIE_NAME, '', cookieOptions(0));
  await logEvent('logout', request);
  return response;
}
