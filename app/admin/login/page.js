import PageTitle from '../../components/PageTitle';
import LoginForm from './LoginForm';

export const metadata = { title: 'Admin Login', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const nextValue = typeof params?.next === 'string' ? params.next : '';
  const nextPath = nextValue.startsWith('/') && !nextValue.startsWith('//') ? nextValue : '/admin';
  return (
    <>
      <PageTitle>Admin Login</PageTitle>
      <div className="wrap section admin-editor">
        <LoginForm nextPath={nextPath} />
      </div>
    </>
  );
}
