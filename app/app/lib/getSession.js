import 'server-only';
import { cookies } from 'next/headers';
import { COOKIE_NAME, verifySessionToken } from './session';

// Verifies the admin session cookie inside server components / route handlers.
// (Awaiting works on both the sync (Next 14) and async (Next 15+) cookies() API.)
export async function getSession() {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE_NAME)?.value);
}
