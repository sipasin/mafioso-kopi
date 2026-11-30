import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected routes matching pattern
const protectedAdminRoutes = ['/admin', '/admin/dashboard', '/admin/users', '/admin/products'];
const protectedCustomerRoutes = ['/checkout', '/profile', '/orders'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value || request.headers.get('authorization');
  const userRole = request.cookies.get('user_role')?.value;

  // 1. Check Protected Admin Routes
  if (protectedAdminRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (userRole !== 'Super Admin' && userRole !== 'Admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // 2. Check Protected Customer Routes
  if (protectedCustomerRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/checkout/:path*', '/profile/:path*', '/orders/:path*'],
};
