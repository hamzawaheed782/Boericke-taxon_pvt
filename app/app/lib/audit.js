import 'server-only';
import { getRedis } from './rateLimit';
import { getClientIp } from './requestInfo';

// Audit log of admin authentication events.
// Each event goes to (1) the console as one JSON line (searchable in hosting logs) and
// (2) a capped Redis list (last 200 events) that /admin/activity displays.
// Passwords are never logged.
const LIST_KEY = 'admin:audit';
const MAX_EVENTS = 200;
const memoryEvents = [];

export async function logEvent(event, request, extra = {}) {
  const entry = {
    time: new Date().toISOString(),
    event,
    ip: getClientIp(request),
    userAgent: (request.headers.get('user-agent') || '').slice(0, 200),
    ...extra,
  };
  console.log(JSON.stringify({ audit: true, ...entry }));

  try {
    const r = getRedis();
    if (r) {
      await r.lpush(LIST_KEY, entry);
      await r.ltrim(LIST_KEY, 0, MAX_EVENTS - 1);
    } else {
      memoryEvents.unshift(entry);
      memoryEvents.length = Math.min(memoryEvents.length, MAX_EVENTS);
    }
  } catch (error) {
    console.error('[admin-auth] could not store audit event', error instanceof Error ? error.message : error);
  }
  return entry;
}

export async function getRecentEvents(limit = MAX_EVENTS) {
  try {
    const r = getRedis();
    if (r) return await r.lrange(LIST_KEY, 0, limit - 1);
  } catch (error) {
    console.error('[admin-auth] could not read audit events', error instanceof Error ? error.message : error);
  }
  return memoryEvents.slice(0, limit);
}

// Optional email alert when a successful login comes from an IP not seen before.
export async function alertIfNewIp(entry) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_ALERT_EMAIL;
  if (!apiKey || !to) return;
  try {
    const r = getRedis();
    if (!r) return;
    const added = await r.sadd('admin:known_ips', entry.ip);
    if (added !== 1) return; // IP already known
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ADMIN_ALERT_FROM || 'Admin alerts <onboarding@resend.dev>',
        to: [to],
        subject: 'Admin login from a new IP address',
        text: `A successful admin login happened at ${entry.time} from IP ${entry.ip}.\nBrowser: ${entry.userAgent}\n\nIf this was not you, change SESSION_SECRET and the admin password hash immediately.`,
      }),
    });
  } catch (error) {
    console.error('[admin-auth] new-IP alert failed', error instanceof Error ? error.message : error);
  }
}
