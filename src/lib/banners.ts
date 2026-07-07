import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import type { Banner, BannerInput } from '@/types/banner'

// 서버 전용 데이터 접근 계층. 저장소는 환경에 따라 자동 분기한다.
//   - BLOB_READ_WRITE_TOKEN 있음 (Vercel/프로덕션) → Vercel Blob (클라우드 파일, 영속·공유)
//   - 없음 (로컬 개발)                              → data/banners.json (로컬 fs)
// 이유: Vercel 서버리스는 파일시스템이 읽기 전용/휘발성이라 로컬 파일 방식은 배포 환경에서
// 동작하지 않는다. Blob은 클라우드에 "파일 하나(JSON)"를 두는 방식이라 기존 구조와 유사하다.
//
// 주의: 동시 쓰기 락은 미구현(관리자 단독·저빈도 쓰기 가정, last-writer-wins).
// (클라이언트 컴포넌트에서 import 금지 — Node fs / 서버 토큰 사용)

const USE_BLOB = !!process.env.BLOB_READ_WRITE_TOKEN
const BLOB_KEY = 'banners.json'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'banners.json')

// 저장소가 비어있을 때 최초 생성되는 예시 배너
const seed: Banner[] = [
  {
    id: 'seed-1',
    title: '쿠팡 추천 배너',
    url: 'https://link.coupang.com/a/fbcgPFgehE',
    bannerTag:
      '<iframe src="https://coupa.ng/cnSgu2" width="120" height="240" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" browsingtopics></iframe>',
    createdAt: 0,
  },
]

// ---- 저수준 read/write (백엔드 분기) ----

async function readBanners(): Promise<Banner[]> {
  if (USE_BLOB) {
    const { list } = await import('@vercel/blob')
    const { blobs } = await list({ prefix: BLOB_KEY })
    const blob = blobs.find((b) => b.pathname === BLOB_KEY)
    if (!blob) {
      await writeBanners(seed)
      return seed
    }
    // Blob은 최대 1분 CDN 캐시가 걸리므로 캐시버스터 + no-store로 최신값을 강제한다.
    const res = await fetch(`${blob.url}?ts=${Date.now()}`, { cache: 'no-store' })
    return (await res.json()) as Banner[]
  }

  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw) as Banner[]
  } catch {
    await writeBanners(seed)
    return seed
  }
}

async function writeBanners(banners: Banner[]): Promise<void> {
  if (USE_BLOB) {
    const { put } = await import('@vercel/blob')
    await put(BLOB_KEY, JSON.stringify(banners), {
      access: 'public',
      addRandomSuffix: false, // 항상 같은 경로에 덮어쓰기
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60, // 최소값 60초 (그보다 낮게 설정 불가)
    })
    return
  }

  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(banners, null, 2), 'utf-8')
}

// ---- 공개 API (시그니처 불변 — API 라우트/페이지는 그대로 재사용) ----

export async function getBanners(): Promise<Banner[]> {
  return readBanners()
}

export async function createBanner(input: BannerInput): Promise<Banner> {
  const banners = await readBanners()
  const banner: Banner = {
    id: randomUUID(),
    createdAt: Date.now(),
    ...input,
  }
  await writeBanners([banner, ...banners])
  return banner
}

export async function updateBanner(
  id: string,
  input: BannerInput
): Promise<Banner | null> {
  const banners = await readBanners()
  const idx = banners.findIndex((b) => b.id === id)
  if (idx === -1) return null
  const updated: Banner = { ...banners[idx], ...input }
  banners[idx] = updated
  await writeBanners(banners)
  return updated
}

export async function deleteBanner(id: string): Promise<void> {
  const banners = await readBanners()
  await writeBanners(banners.filter((b) => b.id !== id))
}
