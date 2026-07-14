import { Card, CardContent } from '@/components/ui'
import type { Banner } from '@/types/banner'

// 배너 1장을 그리는 표현 컴포넌트. 허브 그리드와 넘버 단독 페이지(/{number})가 공유한다.
export function BannerCard({ banner }: { banner: Banner }) {
  return (
    <Card className="border-border">
      <CardContent className="flex flex-col items-center gap-3 p-4">
        {/*
          배너태그는 raw <iframe> HTML 문자열이라 dangerouslySetInnerHTML로 주입.
          쿠팡 iframe의 browsingtopics/referrerpolicy 비표준 속성 때문에 JSX 직접 렌더 불가.
          보안: XSS 위험이 있으나 "관리자만 입력"이라는 신뢰 경계가 있는 목업이므로 허용.
          실서비스라면 도메인 화이트리스트/DOMPurify/속성 파싱 재구성을 권장.
        */}
        <div
          className="max-w-full overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: banner.bannerTag }}
        />
        {banner.title && (
          <p className="text-center text-sm font-medium text-gray-900">
            {banner.title}
          </p>
        )}
        {banner.url && (
          <a
            href={banner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline underline-offset-2 hover:text-gray-900"
          >
            상품 보러가기
          </a>
        )}
      </CardContent>
    </Card>
  )
}
