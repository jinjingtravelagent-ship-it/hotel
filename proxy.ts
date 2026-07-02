import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createHmac } from 'crypto'

function getExpectedToken(): string {
  const password = process.env.APP_PASSWORD ?? ''
  return createHmac('sha256', password).update(password).digest('hex')
}

export function proxy(request: NextRequest) {
  // No auth gate in local development
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  // Allow login page and auth API through without a cookie check
  if (pathname.startsWith('/login') || pathname.startsWith('/api/auth')) {
    return NextResponse.next()
  }

  const cookieValue = request.cookies.get('vibe_scout_auth')?.value
  const expected = getExpectedToken()

  if (!cookieValue || cookieValue !== expected) {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, public assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
