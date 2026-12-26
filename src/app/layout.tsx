import type { Metadata } from 'next'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'
import { media } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Hải Hương Ceramics – Gạch ốp lát, ngói, thiết bị vệ sinh tại Sơn La',
  description: '20 năm cung cấp gạch ốp lát, ngói và thiết bị vệ sinh tại Sơn La. Showroom phường Thảo Nguyên, mở cửa tất cả các ngày 7:30 – 18:00.',
  keywords: 'gạch ốp lát Sơn La, gạch Mộc Châu, thiết bị vệ sinh Sơn La, ngói Prime, ngói Kobeco, Hải Hương Ceramics',
  metadataBase: new URL('https://haihuongceramics.com'),
  openGraph: {
    title: 'Hải Hương Ceramics',
    description: 'Gạch ốp lát, ngói và thiết bị vệ sinh tại Sơn La',
    images: [media['showroom2.jpg']],
    type: 'website',
    locale: 'vi_VN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  )
}
