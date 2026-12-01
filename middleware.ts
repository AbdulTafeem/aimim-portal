import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SESSION_COOKIE_NAME = 'aimim_portal_session';

async function isValidSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.trim().length < 32) return false;

  try {
    const key = new TextEncoder().encode(secret.trim());
    const { payload } = await jwtVerify(token, key, {
      algorithms: ['HS256'],
    });
    return payload.role === 'staff';
  } catch {
    return false;
  }
}

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()'
  );
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload'
  );
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Strip spoofed internal Next.js middleware bypass header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete('x-middleware-subrequest');

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const authenticated = await isValidSession(token);

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard')) {
    if (!authenticated) {
      const loginUrl = new URL('/login', request.url);
      return applySecurityHeaders(NextResponse.redirect(loginUrl));
    }
  }

  // Protect private voter data API routes
  if (pathname.startsWith('/api/votes')) {
    if (!authenticated) {
      return applySecurityHeaders(
        NextResponse.json(
          { status: 'unauthorized', message: 'Authentication required.' },
          { status: 401 }
        )
      );
    }
  }

  // Redirect already logged-in staff away from /login to /dashboard
  if (pathname === '/login' && authenticated) {
    const dashboardUrl = new URL('/dashboard', request.url);
    return applySecurityHeaders(NextResponse.redirect(dashboardUrl));
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  return applySecurityHeaders(response);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|json|xml|txt)$).*)',
  ],
};