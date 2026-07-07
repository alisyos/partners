import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const COOKIE_NAME = 'admin_session'

export async function POST() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0, // 즉시 만료
  })
  return res
}
