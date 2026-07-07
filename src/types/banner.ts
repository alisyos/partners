// 쿠팡 파트너스 배너 도메인 타입

export interface Banner {
  id: string
  title: string // 목록 식별용 제목 (빈 문자열 허용)
  url: string // 파트너스 랜딩 URL (예: https://link.coupang.com/a/...)
  bannerTag: string // raw <iframe ...> HTML 스니펫
  createdAt: number // Date.now()
}

// 폼 입력용 (id/createdAt 제외)
export type BannerInput = Omit<Banner, 'id' | 'createdAt'>
