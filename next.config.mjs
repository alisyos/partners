/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 메인(/)은 파트너스(쿠팡) 허브로 (엣지 레벨 307 리다이렉트)
      { source: '/', destination: '/coupang', permanent: false },
    ]
  },
}

export default nextConfig;
