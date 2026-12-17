// Helpers for request metadata. Safe for Node and Edge.

// Assumes the site runs behind a trusted proxy (Vercel, Netlify, Cloudflare...) that sets
// x-forwarded-for / x-real-ip. If you host without a proxy, these headers can be spoofed.
export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim().slice(0, 64) || 'unknown';
  return (request.headers.get('x-real-ip') || 'unknown').slice(0, 64);
}

// CSRF defence in addition to SameSite cookies: browsers always send Origin on
// cross-origin and same-origin POSTs, so a missing or different Origin is rejected.
export function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
