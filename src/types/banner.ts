// 쿠팡 파트너스 배너 도메인 타입

export interface Banner {
  id: string
  number: number // 공유용 순번 (101부터). 서버가 자동 부여 — 링크 /{number}로 접근
  title: string // 목록 식별용 제목 (빈 문자열 허용)
  url: string // 파트너스 랜딩 URL (예: https://link.coupang.com/a/...)
  bannerTag: string // raw <iframe ...> HTML 스니펫
  createdAt: number // Date.now()
}

// 폼 입력용 (id/number/createdAt 제외 — 모두 서버가 부여)
export type BannerInput = Omit<Banner, 'id' | 'number' | 'createdAt'>
