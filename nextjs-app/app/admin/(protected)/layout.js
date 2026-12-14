import { redirect } from 'next/navigation';
import { isAdmin } from '../../lib/session';

export const dynamic = 'force-dynamic';

// Everything inside this route group needs a valid session cookie.
// The login page lives outside it (app/admin/login).
export default async function ProtectedAdminLayout({ children }) {
  if (!(await isAdmin())) redirect('/admin/login');
  return children;
}
