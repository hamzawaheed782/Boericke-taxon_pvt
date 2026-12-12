import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getSessionCookieName, verifySession } from '../../../lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function protectedRequest() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  if (!(await verifySession(token))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return null;
}

export async function GET() {
  const denied = await protectedRequest();
  if (denied) return denied;
  return NextResponse.json({ error: 'Keystatic API is not configured' }, { status: 404 });
}

export async function POST() {
  const denied = await protectedRequest();
  if (denied) return denied;
  return NextResponse.json({ error: 'Keystatic API is not configured' }, { status: 404 });
}
