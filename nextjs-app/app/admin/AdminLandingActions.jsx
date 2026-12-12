'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLandingActions() {
  const router = useRouter();

  async function logout() {
    const response = await fetch('/api/admin/logout', { method: 'POST' });
    if (response.ok) router.replace('/admin/login');
  }

  return (
    <div className="admin-toolbar">
      <Link className="admin-button" href="/keystatic">Content Editor</Link>
      <Link className="admin-button admin-button-secondary" href="/admin/activity">Activity Log</Link>
      <button type="button" className="admin-button admin-button-danger" onClick={logout}>Log out</button>
    </div>
  );
}
