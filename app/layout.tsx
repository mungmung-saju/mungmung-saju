import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Jua, Gowun_Dodum } from 'next/font/google'
import { CoupangPartnersBanner } from '@/components/coupang-partners-banner'
import './globals.css'

const jua = Jua({
  variable: '--font-heading',
  weight: '400',
  subsets: ['latin'],
})
const gowunDodum = Gowun_Dodum({
  variable: '--font-body',
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: '멍멍사주 · 반려인을 위한 사주',
  description: '강아지와의 궁합, 주인 사주, 오늘의 운세를 귀엽게 확인해보세요',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#f5e9c8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${gowunDodum.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        <CoupangPartnersBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
