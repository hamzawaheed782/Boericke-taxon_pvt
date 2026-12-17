import 'server-only';
import { Redis } from '@upstash/redis';
import { createHash } from 'node:crypto';

// Counts FAILED logins only.
//   per IP:    5 failures / 15 minutes
//   per email: 10 failures / 1 hour (slows distributed guessing)
// Production uses Upstash Redis (serverless instances do not share memory) and FAILS CLOSED
// if Redis is not configured. Development falls back to an in-memory map.
const IP_LIMIT = 5;
const IP_WINDOW = 15 * 60;
const EMAIL_LIMIT = 10;
const EMAIL_WINDOW = 60 * 60;

let redis = null;
export function getRedis() {
  if (!redis && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    redis = Redis.fromEnv();
  }
  return redis;
}

export const limiterAvailable = () => Boolean(getRedis()) || process.env.NODE_ENV !== 'production';

const memory = new Map(); // key -> { count, resetAt } (development only)
let warnedMemory = false;

const hash = (value) => createHash('sha256').update(value.toLowerCase()).digest('hex').slice(0, 32);
const ipKey = (ip) => `rl:ip:${ip}`;
const emailKey = (email) => `rl:email:${hash(email)}`;

async function read(key) {
  const r = getRedis();
  if (r) {
    const [count, ttl] = await Promise.all([r.get(key), r.ttl(key)]);
    if (Number(count) > 0 && ttl === -1) await r.expire(key, EMAIL_WINDOW); // never leave a key without expiry
    return { count: Number(count || 0), ttl: ttl > 0 ? ttl : 0 };
  }
  if (!warnedMemory) {
    warnedMemory = true;
    console.warn('[admin-auth] UPSTASH_REDIS_* not set: using an in-memory rate limiter (development only).');
  }
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= Date.now()) return { count: 0, ttl: 0 };
  return { count: entry.count, ttl: Math.ceil((entry.resetAt - Date.now()) / 1000) };
}

async function bump(key, windowSeconds) {
  const r = getRedis();
  if (r) {
    const count = await r.incr(key);
    if (count === 1) await r.expire(key, windowSeconds);
    return;
  }
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= Date.now()) memory.set(key, { count: 1, resetAt: Date.now() + windowSeconds * 1000 });
  else entry.count += 1;
}

export async function checkLoginAllowed(ip, email) {
  const [byIp, byEmail] = await Promise.all([read(ipKey(ip)), read(emailKey(email))]);
  if (byIp.count >= IP_LIMIT) return { allowed: false, retryAfter: byIp.ttl || IP_WINDOW };
  if (byEmail.count >= EMAIL_LIMIT) return { allowed: false, retryAfter: byEmail.ttl || EMAIL_WINDOW };
  return { allowed: true };
}

export async function recordFailure(ip, email) {
  await Promise.all([bump(ipKey(ip), IP_WINDOW), bump(emailKey(email), EMAIL_WINDOW)]);
}

export async function clearFailures(ip) {
  const r = getRedis();
  if (r) await r.del(ipKey(ip));
  else memory.delete(ipKey(ip));
}
