import { redirect } from 'next/navigation';
import PageTitle from '../../../components/PageTitle';
import { getSession } from '../../../lib/getSession';
import { safeNextPath } from '../../../lib/session';
import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin login', robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const next = safeNextPath(Array.isArray(params?.next) ? params.next[0] : params?.next);

  if (await getSession()) redirect(next);

  return (
    <>
      <PageTitle>Admin login</PageTitle>
      <section className="wrap section">
        <LoginForm next={next} />
      </section>
    </>
  );
}
