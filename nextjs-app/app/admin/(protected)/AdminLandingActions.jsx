'use client';

import { useRouter } from 'next/navigation';

export default function AdminLandingActions() {
  const router = useRouter();

  async function logout() {
    const response = await fetch('/api/admin/logout', { method: 'POST' });
    if (response.ok) router.replace('/admin/login');
  }

  return (
    <div className="admin-toolbar">
      {/* Plain <a>: the Keystatic editor is its own app, not a normal site page. */}
      <a className="admin-button" href="/keystatic">Edit blog posts</a>
      <button type="button" className="admin-button admin-button-danger" onClick={logout}>Log out</button>
    </div>
  );
}
