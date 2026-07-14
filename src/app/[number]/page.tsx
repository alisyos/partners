import { notFound } from 'next/navigation'
import { getBannerByNumber } from '@/lib/banners'
import { BannerCard } from '@/components/banner-card'

// 공유 링크 /{number} — 해당 순번의 배너 1개만 노출한다.
// Blob/파일 저장소를 항상 최신으로 읽기 위해 동적 렌더링
export const dynamic = 'force-dynamic'

export default async function BannerNumberPage({
  params,
}: {
  params: { number: string }
}) {
  // 숫자가 아닌 경로(/abc 등)는 404. 루트 정적 라우트(/, /login)는 Next가 우선하므로 여기 오지 않음.
  const n = Number(params.number)
  if (!Number.isInteger(n)) notFound()

  const banner = await getBannerByNumber(n)
  if (!banner) notFound()

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">파트너스(쿠팡)</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          아래 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공 받습니다.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        <BannerCard banner={banner} />
      </div>
    </div>
  )
}
