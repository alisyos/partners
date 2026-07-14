'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Textarea,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui'
import type { Banner, BannerInput } from '@/types/banner'

const emptyForm: BannerInput = { title: '', url: '', bannerTag: '' }

export default function CoupangAdminPage() {
  const router = useRouter()
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)

  // 추가 폼
  const [form, setForm] = useState<BannerInput>(emptyForm)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // 수정 Dialog
  const [editId, setEditId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<BannerInput>(emptyForm)
  const [editError, setEditError] = useState<string | null>(null)

  const refetch = async () => {
    const res = await fetch('/api/banners')
    const data = (await res.json()) as Banner[]
    setBanners(data)
    setLoading(false)
  }

  useEffect(() => {
    refetch()
  }, [])

  const validate = (input: BannerInput) => {
    if (!input.url.trim()) return 'URL을 입력해주세요.'
    if (!input.bannerTag.trim()) return '배너 태그를 입력해주세요.'
    return null
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    const msg = validate(form)
    if (msg) {
      setError(msg)
      return
    }
    setSubmitting(true)
    const res = await fetch('/api/banners', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSubmitting(false)
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error ?? '등록에 실패했습니다.')
      return
    }
    // Blob은 최종적 일관성(쓰기 직후 재조회 시 잠깐 이전 값)이라, 재조회 대신
    // API가 돌려준 생성 결과로 목록을 즉시 갱신한다.
    const created = (await res.json()) as Banner
    setBanners((prev) => [created, ...prev])
    setForm(emptyForm)
    setError(null)
  }

  const openEdit = (id: string) => {
    const target = banners.find((b) => b.id === id)
    if (!target) return
    setEditId(id)
    setEditForm({ title: target.title, url: target.url, bannerTag: target.bannerTag })
    setEditError(null)
  }

  const handleSaveEdit = async () => {
    if (!editId) return
    const msg = validate(editForm)
    if (msg) {
      setEditError(msg)
      return
    }
    const res = await fetch(`/api/banners/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setEditError(data.error ?? '수정에 실패했습니다.')
      return
    }
    const updated = (await res.json()) as Banner
    setBanners((prev) => prev.map((b) => (b.id === updated.id ? updated : b)))
    setEditId(null)
  }

  const handleRemove = async (id: string) => {
    const res = await fetch(`/api/banners/${id}`, { method: 'DELETE' })
    if (!res.ok) return
    setBanners((prev) => prev.filter((b) => b.id !== id))
  }

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  // 공유 링크(절대 URL) 복사. 복사한 넘버를 잠깐 표시해 피드백을 준다.
  const [copiedNumber, setCopiedNumber] = useState<number | null>(null)
  const handleCopyLink = async (number: number) => {
    const link = `${window.location.origin}/${number}`
    try {
      await navigator.clipboard.writeText(link)
    } catch {
      // 클립보드 API 미지원/거부 시 프롬프트로 대체
      window.prompt('공유 링크를 복사하세요', link)
      return
    }
    setCopiedNumber(number)
    setTimeout(() => setCopiedNumber((c) => (c === number ? null : c)), 1500)
  }

  return (
    <div className="p-8">
      <header className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">관리자</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            배너 태그(iframe)와 URL을 등록하면 파트너스(쿠팡) 허브 페이지에 게시됩니다.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          로그아웃
        </Button>
      </header>

      {/* 배너 추가 폼 */}
      <Card className="mb-8 border-border">
        <CardHeader>
          <CardTitle>배너 등록</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">제목</Label>
              <Input
                id="title"
                placeholder="예: 쿠팡 추천 상품"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                placeholder="https://link.coupang.com/a/..."
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bannerTag">배너 태그 (iframe HTML)</Label>
              <Textarea
                id="bannerTag"
                rows={4}
                placeholder='<iframe src="https://coupa.ng/..." width="120" height="240" ...></iframe>'
                value={form.bannerTag}
                onChange={(e) => setForm({ ...form, bannerTag: e.target.value })}
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={submitting}>
              {submitting ? '등록 중…' : '배너 등록'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* 등록 목록 */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>등록된 배너</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-muted-foreground">불러오는 중…</p>
          ) : banners.length === 0 ? (
            <p className="text-sm text-muted-foreground">등록된 배너가 없습니다.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[72px]">넘버</TableHead>
                  <TableHead>제목</TableHead>
                  <TableHead className="w-[200px]">공유 링크</TableHead>
                  <TableHead>URL</TableHead>
                  <TableHead className="w-[160px] text-right">작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {banners.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-semibold tabular-nums">
                      {b.number}
                    </TableCell>
                    <TableCell className="font-medium">
                      {b.title || <span className="text-muted-foreground">(제목 없음)</span>}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`/${b.number}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground underline underline-offset-2 hover:text-gray-900"
                        >
                          /{b.number}
                        </a>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopyLink(b.number)}
                        >
                          {copiedNumber === b.number ? '복사됨' : '복사'}
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[280px] truncate text-muted-foreground">
                      {b.url}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEdit(b.id)}
                        >
                          수정
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleRemove(b.id)}
                        >
                          삭제
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* 수정 Dialog */}
      <Dialog open={editId !== null} onOpenChange={(open) => !open && setEditId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>배너 수정</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="edit-title">제목</Label>
              <Input
                id="edit-title"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-url">URL</Label>
              <Input
                id="edit-url"
                value={editForm.url}
                onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-bannerTag">배너 태그 (iframe HTML)</Label>
              <Textarea
                id="edit-bannerTag"
                rows={4}
                value={editForm.bannerTag}
                onChange={(e) => setEditForm({ ...editForm, bannerTag: e.target.value })}
              />
            </div>
            {editError && <p className="text-sm text-destructive">{editError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditId(null)}>
              취소
            </Button>
            <Button onClick={handleSaveEdit}>저장</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
