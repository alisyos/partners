import { redirect } from 'next/navigation'

// 루트(/)는 파트너스(쿠팡) 허브를 메인으로 사용
export default function Home() {
  redirect('/coupang')
}
