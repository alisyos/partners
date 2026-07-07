import Link from 'next/link'

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-[230px] bg-white border-r border-gray-200 shadow-sm">
      <div className="p-6">
        {/* 로고 영역 */}
        <div className="mb-12">
          <Link href="/coupang" className="text-xl font-bold text-gray-900">
            파트너스 허브
          </Link>
        </div>

        {/* 네비게이션 메뉴 */}
        <nav className="space-y-2">
          <Link
            href="/coupang"
            className="flex items-center py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
          >
            파트너스(쿠팡)
          </Link>
          <Link
            href="/coupang/admin"
            className="flex items-center py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
          >
            관리자
          </Link>
        </nav>
      </div>
    </aside>
  )
}