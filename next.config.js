/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // Web chỉ giới thiệu sản phẩm, không bán hàng và không hiện giá.
  async redirects() {
    return ['/bao-gia', '/gio-hang', '/dat-hang'].map(source => ({ source, destination: '/lien-he', permanent: false }))
  },
}

module.exports = nextConfig
