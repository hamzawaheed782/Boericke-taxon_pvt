import PageTitle from '../components/PageTitle';
import AdminLandingActions from './AdminLandingActions';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default function AdminPage() {
  return (
    <>
      <PageTitle>Admin</PageTitle>
      <div className="wrap section admin-editor">
        <p>Choose an admin tool or review recent authentication activity.</p>
        <AdminLandingActions />
      </div>
    </>
  );
}
