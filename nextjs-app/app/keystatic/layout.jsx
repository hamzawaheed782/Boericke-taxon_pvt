import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import KeystaticApp from './keystatic';
import { getSessionCookieName, verifySession } from '../lib/session';

export const metadata = { robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Layout() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  if (!(await verifySession(token))) redirect('/admin/login');
  return <KeystaticApp />;
}
