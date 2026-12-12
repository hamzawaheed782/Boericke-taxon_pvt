import { Redis } from '@upstash/redis';

const AUDIT_KEY = 'admin:audit:events';

function getRedis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  return Redis.fromEnv();
}

export async function logAuthEvent(event) {
  console.log(JSON.stringify(event));
  const redis = getRedis();
  if (!redis) return;
  try {
    await redis.lpush(AUDIT_KEY, JSON.stringify(event));
    await redis.ltrim(AUDIT_KEY, 0, 199);
  } catch (error) {
    console.error(JSON.stringify({ time: new Date().toISOString(), event: 'audit-write-error', detail: error instanceof Error ? error.message : 'unknown' }));
  }
}

export async function getAuthEvents() {
  const redis = getRedis();
  if (!redis) return [];
  try {
    const values = await redis.lrange(AUDIT_KEY, 0, 199);
    return values.map((value) => {
      try { return typeof value === 'string' ? JSON.parse(value) : value; } catch { return null; }
    }).filter(Boolean);
  } catch (error) {
    console.error(JSON.stringify({ time: new Date().toISOString(), event: 'audit-read-error', detail: error instanceof Error ? error.message : 'unknown' }));
    return [];
  }
}

export async function resetIpFailure(ip) {
  const redis = getRedis();
  if (!redis) return;
  try { await redis.del(`admin:login-failures:ip:${ip}`); } catch {}
}

export async function hasSeenIp(ip) {
  const redis = getRedis();
  if (!redis) return true;
  try {
    return Boolean(await redis.sismember('admin:login:known-ips', ip));
  } catch { return true; }
}

export async function rememberIp(ip) {
  const redis = getRedis();
  if (!redis) return;
  try { await redis.sadd('admin:login:known-ips', ip); } catch {}
}

export async function sendLoginAlert(ip) {
  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_ALERT_EMAIL) return;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Boericke & Taxon Labs <onboarding@resend.dev>',
        to: [process.env.ADMIN_ALERT_EMAIL],
        subject: 'New admin login',
        text: `A successful admin login occurred from a new IP (${ip}). Time: ${new Date().toISOString()}`,
      }),
    });
  } catch {
    console.error(JSON.stringify({ time: new Date().toISOString(), event: 'login-alert-error', detail: 'Resend alert failed' }));
  }
}
