// Layer 1 of admin protection. (Layer 2: layouts check the session on the server.
// Layer 3: the Keystatic and admin API routes verify the session themselves.)
// Next.js 16 renamed this convention to "proxy.js"; if you see a deprecation notice you can
// rename this file to proxy.js and the exported function to "proxy". Behaviour is the same.
import { NextResponse } from 'next/server';
import {
  COOKIE_NAME,
  cookieOptions,
  needsRefresh,
  refreshedToken,
  remainingSeconds,
  safeNextPath,
  verifySessionToken,
} from './app/lib/session';

// Protected paths. Add new admin areas here.
export const config = {
  matcher: ['/admin', '/admin/:path*', '/keystatic', '/keystatic/:path*', '/api/keystatic/:path*', '/api/admin/:path*'],
};

const PUBLIC_PATHS = new Set(['/admin/login', '/api/admin/login']);

export async function middleware(request) {
  const { pathname: rawPath, search } = request.nextUrl;
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath; // tolerate trailingSlash: true
  const isApi = pathname.startsWith('/api/');

  const session = await verifySessionToken(request.cookies.get(COOKIE_NAME)?.value);

  if (PUBLIC_PATHS.has(pathname)) {
    if (session && pathname === '/admin/login') {
      return NextResponse.redirect(new URL(safeNextPath(request.nextUrl.searchParams.get('next')), request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    if (isApi) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
    }
    const login = new URL('/admin/login', request.url);
    login.searchParams.set('next', safeNextPath(pathname + search));
    return NextResponse.redirect(login);
  }

  const response = NextResponse.next();
  if (needsRefresh(session)) {
    // Sliding idle timeout: new "last activity", same absolute expiry.
    response.cookies.set(COOKIE_NAME, await refreshedToken(session), cookieOptions(remainingSeconds(session)));
  }
  return response;
}
