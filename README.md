# 쿠팡 파트너스 허브 (partners)

쿠팡 파트너스 제휴 배너를 게시하는 허브 사이트입니다.
**관리자**가 배너 태그(iframe)와 URL을 등록하면 **사용자 허브 페이지**에 배너가 게시되고, 모든 방문자에게 동일하게 노출됩니다.

- 🌐 프로덕션: **https://partners-lac-xi.vercel.app**
  - 사용자 허브: `/coupang`
  - 관리자: `/coupang/admin`
- 📦 GitHub: `alisyos/partners` → Vercel 프로젝트 `partners` (push 시 자동 배포)

---

## 기술 스택

- **Next.js 14.2.30** (App Router) / **TypeScript**
- **Tailwind CSS** + **Radix UI** 기반 커스텀 컴포넌트 (`src/components/ui/`)
- **Vercel Blob** — 배너 데이터 저장소 (프로덕션)
- 폰트: Pretendard

---

## 빠른 시작 (로컬 개발)

```bash
npm install
npm run dev
# http://localhost:3000/coupang 접속
```

- 로컬에서는 Blob 토큰이 없으면 **`data/banners.json` 파일(fs 폴백)** 로 동작합니다. 별도 설정 없이 바로 개발 가능합니다.
- 로컬에서도 실제 Blob으로 테스트하려면 `vercel env pull`로 `.env.local`에 `BLOB_READ_WRITE_TOKEN`을 받으면 자동으로 Blob 모드가 됩니다.

### ⚠️ Windows / WSL 사용 시 주의

이 저장소의 `node_modules`가 WSL(Linux)에서 설치된 경우, Windows에는 `next` 실행 셰임(`next.cmd`)이 없어 PowerShell에서 `npm run dev`가
`'next'은(는) ... 명령이 아닙니다` 오류를 낼 수 있습니다. 다음 중 하나로 해결하세요.

```powershell
# 방법 A (권장): Windows에서 재설치 → 실행 셰임 생성 후 정상 동작
npm install
npm run dev

# 방법 B: next를 node로 직접 실행 (재설치 없이 즉시)
node node_modules\next\dist\bin\next dev
```

### 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 (http://localhost:3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm start` | 프로덕션 서버 |
| `npm run lint` | 린트 |

---

## 주요 경로

| 경로 | 유형 | 역할 |
|---|---|---|
| `/` | 리다이렉트 | `/coupang`로 이동(메인) |
| `/coupang` | 페이지(서버 컴포넌트) | 사용자 허브 — 등록된 배너를 그리드로 게시 (SSR, 공개) |
| `/coupang/admin` | 페이지(클라이언트) | 관리자 — 배너 등록/수정/삭제 (**로그인 필요**) |
| `/login` | 페이지(클라이언트) | 관리자 로그인 폼 |
| `GET /api/banners` | API | 배너 목록 조회 (공개) |
| `POST /api/banners` | API | 배너 등록 (**인증 필요**) |
| `PUT /api/banners/[id]` | API | 배너 수정 (**인증 필요**) |
| `DELETE /api/banners/[id]` | API | 배너 삭제 (**인증 필요**) |
| `POST /api/login` | API | 로그인(쿠키 설정) |
| `POST /api/logout` | API | 로그아웃 |

---

## 디렉터리 구조

```
src/
├── app/
│   ├── coupang/
│   │   ├── page.tsx           # 사용자 허브 (async 서버 컴포넌트, getBanners() 직접 호출)
│   │   └── admin/page.tsx     # 관리자 (클라이언트, /api/banners로 CRUD)
│   ├── api/banners/
│   │   ├── route.ts           # GET(목록) / POST(등록)
│   │   └── [id]/route.ts      # PUT(수정) / DELETE(삭제)
│   ├── globals.css            # 색상 CSS 변수 + Pretendard
│   └── layout.tsx             # 루트 레이아웃 (사이드바 + main)
├── lib/
│   └── banners.ts             # ★ 저장 계층 (Blob/fs 자동 분기) — 저장소 로직은 전부 여기
├── types/
│   └── banner.ts              # Banner / BannerInput 타입
└── components/
    ├── layout/sidebar.tsx     # 좌측 네비게이션
    └── ui/                    # Radix 기반 커스텀 UI 컴포넌트 (배럴 export)
```

배너 데이터 형태 (`src/types/banner.ts`):

```ts
interface Banner {
  id: string
  title: string      // 제목 (빈 문자열 허용)
  url: string        // 파트너스 랜딩 URL
  bannerTag: string  // raw <iframe ...> HTML 스니펫
  createdAt: number
}
```

---

## 데이터 저장 방식 (중요)

모든 저장 로직은 **`src/lib/banners.ts`의 4개 함수** 뒤로 격리되어 있습니다:
`getBanners` / `createBanner` / `updateBanner` / `deleteBanner`.
API 라우트와 페이지는 이 4개 함수만 호출하므로, **저장소를 바꾸려면 이 파일만 수정**하면 됩니다.

내부 `readBanners` / `writeBanners`는 환경변수 `BLOB_READ_WRITE_TOKEN` 유무로 백엔드를 자동 분기합니다:

| 환경 | `BLOB_READ_WRITE_TOKEN` | 저장 위치 |
|---|---|---|
| **Vercel (프로덕션)** | 있음 | **Vercel Blob** (`banners.json` 객체, 영속·전체 공유) |
| **로컬 개발** | 없음 | `data/banners.json` (로컬 파일, `.gitignore` 처리됨) |

> **왜 로컬 파일이 아니라 Blob인가?** Vercel 서버리스는 파일시스템이 읽기 전용이라 배포 환경에서 파일 쓰기가 불가능합니다. 그래서 프로덕션은 클라우드 저장소인 Blob을 사용합니다. (CSV/JSON 같은 파일 "형식"의 문제가 아니라 저장 "위치"의 문제입니다.)

배너 태그가 쉼표·따옴표가 많은 iframe HTML이라 데이터는 **JSON**으로 저장합니다(CSV 부적합).

---

## 배포 (Vercel)

### 자동 배포

`main` 브랜치에 **push하면 Vercel이 자동으로 재배포**합니다. (GitHub 저장소 `alisyos/partners` ↔ Vercel 프로젝트 `partners` 연결됨)

```bash
git add -A
git commit -m "변경 내용"
git push        # → 자동 배포
```

### Blob 스토어 (최초 1회 — 이미 설정 완료됨)

프로덕션 저장소로 Blob 스토어 `partners-blob`이 연결되어 있고, `BLOB_READ_WRITE_TOKEN`이 프로젝트 환경변수(Production/Preview/Development)에 주입되어 있습니다. 새 환경에서 다시 세팅해야 한다면:

```bash
# 프로젝트 링크된 상태에서 실행하면 스토어 생성 + 토큰 자동 주입
vercel link
vercel blob create-store <스토어명> --access public --yes
```

또는 Vercel 대시보드에서 **Storage → Create Database → Blob** 생성 후 프로젝트에 Connect 하면 됩니다.

---

## 향후 수정 가이드

자주 하게 될 작업별 진입점입니다.

- **배너 필드 추가/변경**: `src/types/banner.ts`(타입) → `src/app/coupang/admin/page.tsx`(입력 폼·목록) → `src/app/coupang/page.tsx`(허브 표시) → `src/app/api/banners/route.ts`·`[id]/route.ts`(검증).
- **저장소 교체** (예: 즉시 일관성이 필요해 Vercel KV로): `src/lib/banners.ts`의 `readBanners`/`writeBanners`만 교체. 상위 코드(API·페이지)는 수정 불필요.
- **메뉴 추가/변경**: `src/components/layout/sidebar.tsx`.
- **색상/디자인 토큰**: `src/app/globals.css`(:root CSS 변수) + `tailwind.config.ts`(hsl 매핑). shadcn 시맨틱 토큰(`bg-primary`, `bg-card`, `border-input` 등)이 여기서 정의되므로, UI 컴포넌트가 무색으로 보이면 이 두 파일을 확인.

---

## 관리자 인증

`/coupang/admin`과 배너 변경 API(POST/PUT/DELETE)는 로그인해야 사용할 수 있습니다. `src/middleware.ts`가 인증 게이트 역할을 하며, 로그인 시 서버가 httpOnly 쿠키(`admin_session`)를 설정합니다.

자격증명은 **환경변수**로 관리합니다(비밀번호를 코드/깃에 두지 않음). 아래 3개를 로컬 `.env.local`과 Vercel 프로젝트 환경변수에 설정해야 합니다:

| 변수 | 설명 |
|---|---|
| `ADMIN_USERNAME` | 관리자 ID |
| `ADMIN_PASSWORD` | 관리자 PW |
| `ADMIN_SESSION_SECRET` | 세션 쿠키에 담기는 랜덤 시크릿(예: `openssl rand -hex 32`) |

Vercel 등록 예: `printf 'admin' | vercel env add ADMIN_USERNAME production` (Production/Development). 변경 후에는 재배포해야 반영됩니다.

> ⚠️ 미들웨어는 `ADMIN_SESSION_SECRET`가 없으면 항상 미인증으로 처리합니다. 로컬에서 로그인이 안 되면 `.env.local`에 3개 변수가 있는지 확인하세요.

## 알려진 제약 / 주의

- **Blob 최종적 일관성**: 저장 직후 공개 허브(`/coupang`)는 최대 ~60초간 이전 상태가 보일 수 있습니다(Blob CDN 캐시 최소 60초). 관리자 화면은 API 응답으로 **낙관적 갱신**하여 즉시 반영됩니다. 공개 페이지도 즉시 반영이 꼭 필요하면 저장소를 Vercel KV로 교체하세요.
- **간이 인증**: 단일 관리자 계정(공유 시크릿 쿠키) 수준입니다. 다중 사용자/권한이 필요하면 NextAuth 등 정식 인증으로 확장하세요.
- **쓰기 락 없음**: 관리자 단독·저빈도 쓰기를 가정합니다(last-writer-wins). 다중 관리자 동시 편집이 필요하면 DB로 이관 권장.
- **`dangerouslySetInnerHTML`**: 허브 페이지가 배너 iframe HTML을 직접 주입합니다. "관리자만 입력"이라는 신뢰 경계 전제이며, 외부 입력을 받게 되면 도메인 화이트리스트/sanitize가 필요합니다.
