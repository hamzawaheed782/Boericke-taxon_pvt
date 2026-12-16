import { redirect } from 'next/navigation';
import { isAdmin } from '../lib/session';
import KeystaticApp from './keystatic';

export const metadata = { title: 'Blog editor', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function KeystaticLayout() {
  if (!(await isAdmin())) redirect('/admin/login?next=/keystatic');
  return <KeystaticApp />;
}
