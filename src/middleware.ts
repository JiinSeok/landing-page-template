import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

import { ROUTER } from './constants/router';
import { locales } from './i18n';

// Middleware configuration
export const config = {
  matcher: [
    // Match all paths except for:
    // - API routes
    // - Next.js internal routes
    // - Static files
    // - Favicon
    // - Images
    '/((?!api|_next|static|favicon.ico|images).*)',
  ],
}

// Middleware function for handling authentication and localization
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip for API routes
  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Extract locale from the pathname if present
  const segments = pathname.split('/')
  const firstSegment = segments[1] || ''
  const isLocale = locales.includes(firstSegment)

  // Get the pathname without locale
  const pathnameWithoutLocale = isLocale 
    ? pathname.replace(new RegExp(`^/${firstSegment}`), '') || '/'
    : pathname

  // Get the authentication token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  // If the user is not authenticated and trying to access a protected route,
  // redirect to the sign-in page
  if (!token && pathnameWithoutLocale !== '/' && !pathnameWithoutLocale.startsWith('/sign-in')) {
    const url = request.nextUrl.clone()
    const locale = isLocale ? firstSegment : ''

    url.pathname = `${locale ? `/${locale}` : ''}${ROUTER.SignIn.path}`
    url.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}
