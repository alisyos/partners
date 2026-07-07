/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 허브는 이제 루트(/)에 있음. 옛 주소(/coupang)는 /로 리다이렉트
      { source: '/coupang', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig;
