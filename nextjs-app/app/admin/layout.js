import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionCookieName, verifySession } from '../lib/session';

export const metadata = {
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }) {
  const requestHeaders = await headers();
  if (requestHeaders.get('x-admin-request-path') === '/admin/login') return children;

  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionCookieName())?.value;
  if (!(await verifySession(token))) redirect('/admin/login');
  return children;
}
