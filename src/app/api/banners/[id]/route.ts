import { NextResponse } from 'next/server'
import { updateBanner, deleteBanner } from '@/lib/banners'
import type { BannerInput } from '@/types/banner'

export const dynamic = 'force-dynamic'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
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

  const updated = await updateBanner(params.id, { title, url, bannerTag })
  if (!updated) {
    return NextResponse.json(
      { error: '해당 배너를 찾을 수 없습니다.' },
      { status: 404 }
    )
  }
  return NextResponse.json(updated)
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await deleteBanner(params.id)
  return NextResponse.json({ ok: true })
}
