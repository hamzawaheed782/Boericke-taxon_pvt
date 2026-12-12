import PageTitle from '../../components/PageTitle';
import { getAuthEvents } from '../../lib/authAudit';

export const metadata = { title: 'Admin Activity', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function ActivityPage() {
  const events = await getAuthEvents();
  return (
    <>
      <PageTitle>Admin Activity</PageTitle>
      <div className="wrap section admin-editor">
        <div className="admin-posts">
          <table>
            <thead><tr><th>Time</th><th>Event</th><th>IP</th><th>User agent</th><th>Email attempt</th></tr></thead>
            <tbody>
              {events.length ? events.map((event, index) => (
                <tr key={`${event.time}-${index}`}>
                  <td>{event.time}</td><td>{event.event}</td><td>{event.ip}</td><td>{event.userAgent || ''}</td><td>{event.emailAttempted || ''}</td>
                </tr>
              )) : <tr><td colSpan="5">No authentication events recorded.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
