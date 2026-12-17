/** Example next.config.js - merge the `headers` part into YOUR existing config. */
const globalHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // Report-Only first: Next.js and the Keystatic editor use inline scripts/styles. Watch the browser
  // console for violations, fix them, then rename this header to Content-Security-Policy.
  {
    key: 'Content-Security-Policy-Report-Only',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://api.github.com https://github.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
];

const protectedHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cache-Control', value: 'no-store' },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
];

// Keep in sync with the matcher in middleware.js
const protectedPaths = ['/admin', '/admin/:path*', '/keystatic', '/keystatic/:path*', '/api/keystatic/:path*', '/api/admin/:path*'];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      { source: '/:path*', headers: globalHeaders },
      ...protectedPaths.map((source) => ({ source, headers: protectedHeaders })),
    ];
  },
};

module.exports = nextConfig;
