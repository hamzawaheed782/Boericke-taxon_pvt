import { redirect } from 'next/navigation';
import { getSession } from '../../lib/getSession';
import KeystaticApp from './keystatic';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Content editor', robots: { index: false, follow: false } };

// Layer 2 for the Keystatic editor. It has its own root layout so the public site's CSS never leaks into it.
export default async function KeystaticLayout() {
  if (!(await getSession())) redirect('/admin/login?next=/keystatic');
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
