'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Card, CardContent, Input } from '@/components/ui'
import type { Banner } from '@/types/banner'

export function BannerHub({ banners }: { banners: Banner[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return banners
    // 제목 기준 대소문자 무시 부분일치 (URL/iframe은 모두 쿠팡 도메인이라 검색 제외)
    return banners.filter((b) => b.title.toLowerCase().includes(q))
  }, [banners, query])

  if (banners.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed border-border py-20">
        <p className="text-sm text-muted-foreground">등록된 배너가 없습니다.</p>
      </div>
    )
  }

  return (
    <div>
      {/* 검색창 */}
      <div className="mb-6 flex items-center gap-3">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="키워드로 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <span className="whitespace-nowrap text-sm text-muted-foreground">
          {filtered.length}개
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-border py-20">
          <p className="text-sm text-muted-foreground">
            &lsquo;{query.trim()}&rsquo;에 대한 검색 결과가 없습니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((b) => (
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
