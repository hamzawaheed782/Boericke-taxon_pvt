import { redirect } from 'next/navigation';
import { getSession } from '../../../lib/getSession';

export const dynamic = 'force-dynamic';

// Layer 2: every page under /admin (except /admin/login) re-checks the session on the server.
export default async function ProtectedLayout({ children }) {
  if (!(await getSession())) redirect('/admin/login');
  return children;
}
