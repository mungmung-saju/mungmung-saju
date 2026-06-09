import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Jua, Gowun_Dodum } from 'next/font/google'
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
  title: '오늘 마트 쉬나요? - 대형마트 휴무일 & 장보기',
  description:
    '이마트, 홈플러스, 롯데마트 정기 휴무일과 오늘 영업 여부를 확인하세요. 마트 휴무일엔 쿠팡프레시 새벽배송으로 편하게 장보세요.',
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#e0f2fe',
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
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
