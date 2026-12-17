import Link from 'next/link';
import PageTitle from '../../../../components/PageTitle';
import { getRecentEvents } from '../../../../lib/audit';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Login activity', robots: { index: false, follow: false } };

const LABELS = {
  login_success: 'Login',
  login_failed: 'Failed login',
  login_rate_limited: 'Blocked (too many attempts)',
  logout: 'Logout',
};

export default async function ActivityPage() {
  const events = await getRecentEvents(200);

  return (
    <>
      <PageTitle>Login activity</PageTitle>
      <section className="wrap section">
        <p><Link href="/admin" className="blog-back">← Back to admin</Link></p>
        {events.length === 0 ? (
          <p>No activity recorded yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr><th>Time (UTC)</th><th>Event</th><th>IP address</th><th>Email tried</th><th>Browser</th></tr>
              </thead>
              <tbody>
                {events.map((event, index) => (
                  <tr key={`${event.time}-${index}`}>
                    <td>{String(event.time).replace('T', ' ').slice(0, 19)}</td>
                    <td>{LABELS[event.event] || event.event}</td>
                    <td>{event.ip}</td>
                    <td>{event.emailAttempted || ''}</td>
                    <td>{event.userAgent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
