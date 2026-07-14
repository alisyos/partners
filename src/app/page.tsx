import { BannerHub } from '@/components/banner-hub'
import { getBanners } from '@/lib/banners'

// 파일/Blob 저장소를 항상 최신으로 읽기 위해 동적 렌더링
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const banners = await getBanners()

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">파트너스(쿠팡)</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          아래 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공 받습니다.
        </p>
      </header>

      <BannerHub banners={banners} />
    </div>
  )
}
