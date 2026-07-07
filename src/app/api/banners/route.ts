import { NextResponse } from 'next/server'
import { getBanners, createBanner } from '@/lib/banners'
import type { BannerInput } from '@/types/banner'

// 파일 기반 저장소라 항상 최신 데이터를 반환하도록 캐시 비활성화
export const dynamic = 'force-dynamic'

export async function GET() {
  const banners = await getBanners()
  return NextResponse.json(banners)
}

export async function POST(request: Request) {
  let body: Partial<BannerInput>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: '잘못된 요청 형식입니다.' }, { status: 400 })
  }

  const title = (body.title ?? '').toString()
  const url = (body.url ?? '').toString()
  const bannerTag = (body.bannerTag ?? '').toString()

  if (!url.trim() || !bannerTag.trim()) {
    return NextResponse.json(
      { error: 'URL과 배너 태그는 필수입니다.' },
      { status: 400 }
    )
  }

  const banner = await createBanner({ title, url, bannerTag })
  return NextResponse.json(banner, { status: 201 })
}
