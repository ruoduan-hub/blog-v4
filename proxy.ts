import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { defaultLocale, stripLocalePrefix } from './i18n/config'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Canonicalize explicit default-locale /zh prefix to unprefixed URLs
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = stripLocalePrefix(pathname)
    return NextResponse.redirect(redirectUrl, 308)
  }

  // English routes already carry the explicit /en segment
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return NextResponse.next()
  }

  // Internally rewrite unprefixed default Chinese paths to /zh/* while keeping browser URL clean
  const rewriteUrl = request.nextUrl.clone()
  rewriteUrl.pathname = pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(rewriteUrl)
}

export const config = {
  matcher: [
    // Skip internal routes, APIs, static assets, metadata/feed/search/llms files, and paths with file extensions
    '/((?!api|_next|_vercel|static|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|en/llms\\.txt|feed\\.xml|en/feed\\.xml|search\\.json|search-zh\\.json|search-en\\.json|.*\\..*).*)',
    // Allow blog slugs that contain dots (e.g. /blog/vue.config) to be rewritten/redirected cleanly
    '/blog/:path*',
    '/zh/blog/:path*',
  ],
}
