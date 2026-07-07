import { Card, CardContent } from '@/components/ui'
import { getBanners } from '@/lib/banners'

// 파일 저장소를 항상 최신으로 읽기 위해 동적 렌더링
export const dynamic = 'force-dynamic'

export default async function CoupangHubPage() {
  const banners = await getBanners()

  return (
    <div className="min-h-[calc(100vh-0px)] p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">쿠팡 파트너스 허브</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          아래 게시물은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공 받습니다.
        </p>
      </header>

      {banners.length === 0 ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-border py-20">
          <p className="text-sm text-muted-foreground">등록된 배너가 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {banners.map((b) => (
            <Card key={b.id} className="border-border">
              <CardContent className="flex flex-col items-center gap-3 p-4">
                {/*
                  배너태그는 raw <iframe> HTML 문자열이라 dangerouslySetInnerHTML로 주입.
                  쿠팡 iframe의 browsingtopics/referrerpolicy 비표준 속성 때문에 JSX 직접 렌더 불가.
                  보안: XSS 위험이 있으나 "관리자만 입력"이라는 신뢰 경계가 있는 목업이므로 허용.
                  실서비스라면 도메인 화이트리스트/DOMPurify/속성 파싱 재구성을 권장.
                */}
                <div dangerouslySetInnerHTML={{ __html: b.bannerTag }} />
                {b.title && (
                  <p className="text-center text-sm font-medium text-gray-900">
                    {b.title}
                  </p>
                )}
                {b.url && (
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground underline underline-offset-2 hover:text-gray-900"
                  >
                    상품 보러가기
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
