import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// 관리자 페이지와 배너 변경 API를 보호하는 인증 게이트.
// 인증 = 쿠키 admin_session 값이 ADMIN_SESSION_SECRET와 일치.
// (단일 관리자용 간이 인증: 로그인 시 서버가 이 시크릿을 httpOnly 쿠키로 설정)

const COOKIE_NAME = 'admin_session'

function isAuthed(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret) return false
  return req.cookies.get(COOKIE_NAME)?.value === secret
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const authed = isAuthed(req)

  // 배너 변경 API: 조회(GET)는 공개, 변경(POST/PUT/DELETE)은 인증 필요
  if (pathname.startsWith('/api/banners')) {
    if (req.method === 'GET') return NextResponse.next()
    if (!authed) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }
    return NextResponse.next()
  }

  // 관리자 페이지: 미인증 시 로그인 페이지로
  if (pathname.startsWith('/coupang/admin')) {
    if (!authed) {
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/coupang/admin',
    '/coupang/admin/:path*',
    '/api/banners',
    '/api/banners/:path*',
  ],
}
