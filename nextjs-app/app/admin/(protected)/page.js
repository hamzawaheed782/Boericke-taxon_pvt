import PageTitle from '../../components/PageTitle';
import AdminLandingActions from './AdminLandingActions';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default function AdminPage() {
  return (
    <>
      <PageTitle>Admin</PageTitle>
      <div className="wrap section admin-editor">
        <p>You are signed in. Use the editor to create, edit or delete blog posts.</p>
        <AdminLandingActions />
      </div>
    </>
  );
}
