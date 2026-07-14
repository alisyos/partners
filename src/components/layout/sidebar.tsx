'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      {/* 모바일 상단 바 (데스크톱에서는 숨김) */}
      <div className="fixed left-0 right-0 top-0 z-30 flex h-14 items-center gap-3 border-b border-gray-200 bg-white px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="메뉴 열기"
          className="rounded-lg p-1 text-gray-700 hover:bg-gray-100"
        >
          <Menu className="h-6 w-6" />
        </button>
        <Link href="/" className="text-lg font-bold text-gray-900" onClick={close}>
          파트너스 허브
        </Link>
      </div>

      {/* 오버레이 (드로어 열림 시, 모바일만) */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* 사이드바 본체 (데스크톱 고정 노출 / 모바일 드로어) */}
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-[230px] border-r border-gray-200 bg-white shadow-sm transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* 모바일 전용 닫기 버튼 */}
          <button
            type="button"
            onClick={close}
            aria-label="메뉴 닫기"
            className="absolute right-4 top-4 rounded-lg p-1 text-gray-700 hover:bg-gray-100 lg:hidden"
          >
            <X className="h-6 w-6" />
          </button>

          {/* 로고 영역 */}
          <div className="mb-12">
            <Link href="/" className="text-xl font-bold text-gray-900" onClick={close}>
              파트너스 허브
            </Link>
          </div>

          {/* 네비게이션 메뉴 */}
          <nav className="space-y-2">
            <Link
              href="/"
              onClick={close}
              className="flex items-center py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              파트너스(쿠팡)
            </Link>
            <Link
              href="/coupang/admin"
              onClick={close}
              className="flex items-center py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              관리자
            </Link>
          </nav>
        </div>
      </aside>
    </>
  )
}
