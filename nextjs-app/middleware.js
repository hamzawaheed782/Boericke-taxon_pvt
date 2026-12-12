import { NextResponse } from 'next/server';
import { getSessionCookieName, refreshSession, verifySession } from './app/lib/session';
import { logAuthEvent } from './app/lib/authAudit';

export const protectedPaths = [
  '/admin',
  '/admin/:path*',
  '/keystatic',
  '/keystatic/:path*',
  '/api/keystatic/:path*',
  '/api/admin/:path*',
];

export const config = {
  matcher: ['/admin/:path*', '/keystatic/:path*', '/api/keystatic/:path*', '/api/admin/:path*'],
};

function safeNext(pathname, search) {
  const value = `${pathname}${search || ''}`;
  return value.startsWith('/') && !value.startsWith('//') ? value : '/admin';
}

export async function middleware(request) {
  const { pathname, search } = request.nextUrl;
  if (pathname === '/admin/login') {
    const token = request.cookies.get(getSessionCookieName())?.value;
    if (await verifySession(token)) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    const loginResponse = NextResponse.next();
    loginResponse.headers.set('x-admin-request-path', pathname);
    return loginResponse;
  }

  if (pathname === '/api/admin/login' || pathname === '/api/admin/logout') {
    return NextResponse.next();
  }

  const token = request.cookies.get(getSessionCookieName())?.value;
  const result = await verifySession(token);
  if (!result) {
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0].trim() : request.headers.get('x-real-ip')?.trim() || 'unknown';
    await logAuthEvent({ time: new Date().toISOString(), event: 'session-rejection', ip, userAgent: (request.headers.get('user-agent') || '').trim().slice(0, 200) });

    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const login = new URL('/admin/login', request.url);
    login.searchParams.set('next', safeNext(pathname, search));
    return NextResponse.redirect(login);
  }

  let response = NextResponse.next();
  response.headers.set('x-admin-request-path', pathname);
  if (result.shouldRefresh) {
    const refreshed = await refreshSession(result.payload);
    response.cookies.set(getSessionCookieName(), refreshed, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 8 * 60 * 60,
    });
  }
  return response;
}
