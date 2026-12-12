import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const memory = new Map();

function memoryCheck(key, limit, windowMs) {
  const now = Date.now();
  const entries = memory.get(key)?.filter((time) => now - time < windowMs) || [];
  if (entries.length >= limit) {
    const oldest = entries[0] || now;
    return { success: false, reset: oldest + windowMs };
  }
  entries.push(now);
  memory.set(key, entries);
  return { success: true, reset: now + windowMs };
}

export function getLoginIp(request) {
  // Host assumption: x-forwarded-for is supplied and trusted by the hosting proxy.
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export function createInMemoryLimit(limit, windowMs) {
  return (key) => memoryCheck(key, limit, windowMs);
}

export async function checkLoginLimit(ip, email) {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    if (process.env.NODE_ENV === 'production') return { allowed: false, retryAfter: 60, missingUpstash: true };
    console.warn('ADMIN_AUTH: Upstash is missing; using in-memory login rate limiting in development only');
    const now = Date.now();
    const ipEntries = (memory.get(`fail-ip:${ip}`) || []).filter((time) => now - time < 15 * 60 * 1000);
    const emailEntries = (memory.get(`fail-email:${email.toLowerCase()}`) || []).filter((time) => now - time < 60 * 60 * 1000);
    if (ipEntries.length >= 5) return { allowed: false, retryAfter: Math.max(1, Math.ceil((ipEntries[0] + 15 * 60 * 1000 - now) / 1000)) };
    if (emailEntries.length >= 10) return { allowed: false, retryAfter: Math.max(1, Math.ceil((emailEntries[0] + 60 * 60 * 1000 - now) / 1000)) };
    return { allowed: true };
  }

  const redis = Redis.fromEnv();
  const now = Date.now();
  const ipKey = `admin:failed:ip:${ip}`;
  const emailKey = `admin:failed:email:${email.trim().toLowerCase()}`;
  await Promise.all([
    redis.zremrangebyscore(ipKey, 0, now - 15 * 60 * 1000),
    redis.zremrangebyscore(emailKey, 0, now - 60 * 60 * 1000),
  ]);
  const [ipCount, emailCount] = await Promise.all([redis.zcard(ipKey), redis.zcard(emailKey)]);
  if (ipCount >= 5 || emailCount >= 10) {
    const oldestIp = await redis.zrange(ipKey, 0, 0, { withScores: true });
    const oldestEmail = await redis.zrange(emailKey, 0, 0, { withScores: true });
    const oldest = ipCount >= 5 ? Number(oldestIp?.[1] || now) + 15 * 60 * 1000 : Number(oldestEmail?.[1] || now) + 60 * 60 * 1000;
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((oldest - now) / 1000)) };
  }
  return { allowed: true };
}

export async function recordLoginFailure(ip, email) {
  const now = Date.now();
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    const ipKey = `fail-ip:${ip}`;
    const emailKey = `fail-email:${email.toLowerCase()}`;
    const ipEntries = (memory.get(ipKey) || []).filter((time) => now - time < 15 * 60 * 1000);
    ipEntries.push(now); memory.set(ipKey, ipEntries);
    const emailEntries = (memory.get(emailKey) || []).filter((time) => now - time < 60 * 60 * 1000);
    emailEntries.push(now); memory.set(emailKey, emailEntries);
    return;
  }

  const redis = Redis.fromEnv();
  const ipKey = `admin:failed:ip:${ip}`;
  const emailKey = `admin:failed:email:${email.trim().toLowerCase()}`;
  await redis.zadd(ipKey, { score: now, member: `${now}:${Math.random()}` });
  await redis.zremrangebyscore(ipKey, 0, now - 15 * 60 * 1000);
  await redis.zadd(emailKey, { score: now, member: `${now}:${Math.random()}` });
  await redis.zremrangebyscore(emailKey, 0, now - 60 * 60 * 1000);

  const ipLimiter = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '15 m'), prefix: 'admin-login-ip-failure' });
  const emailLimiter = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(10, '1 h'), prefix: 'admin-login-email-failure' });
  await Promise.all([ipLimiter.limit(ip), emailLimiter.limit(email.trim().toLowerCase())]);
}

export async function resetIpLimit(ip) {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    memory.delete(`ip:${ip}`);
    memory.delete(`fail-ip:${ip}`);
    return;
  }
  try { await Redis.fromEnv().del(`admin:failed:ip:${ip}`); } catch {}
}
