'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui'
import { BannerCard } from '@/components/banner-card'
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((b) => (
            <BannerCard key={b.id} banner={b} />
          ))}
        </div>
      )}
    </div>
  )
}
