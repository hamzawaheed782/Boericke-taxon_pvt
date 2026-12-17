import Link from 'next/link';
import PageTitle from '../../../components/PageTitle';
import LogoutButton from './LogoutButton';

export default function AdminHome() {
  return (
    <>
      <PageTitle>Admin</PageTitle>
      <section className="wrap section">
        <div className="admin-links">
          <Link className="admin-card" href="/keystatic">
            <h2>Content editor</h2>
            <p>Create and edit blog posts. Changes are saved to GitHub and published after the site rebuilds.</p>
          </Link>
          <Link className="admin-card" href="/admin/activity">
            <h2>Login activity</h2>
            <p>Recent sign-ins, failed attempts and logouts.</p>
          </Link>
        </div>
        <div className="admin-toolbar">
          <LogoutButton />
        </div>
      </section>
    </>
  );
}
