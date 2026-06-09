'use client'

import { useState } from 'react'

const COUPANG_LINK = 'https://link.coupang.com/a/ertZY8RfoG'

export function CoupangPartnersBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const handleBannerClick = () => {
    window.open(COUPANG_LINK, '_blank', 'noopener,noreferrer')
  }

  const handleClose = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setIsVisible(false)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-100 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <button
        type="button"
        onClick={handleClose}
        aria-label="배너 닫기"
        className="absolute right-2 top-1.5 flex size-5 items-center justify-center text-xs text-gray-400 transition-colors hover:text-gray-600"
      >
        ✕
      </button>

      <button
        type="button"
        onClick={handleBannerClick}
        className="flex w-full items-center gap-2.5 px-3 pb-1 pt-3 text-left transition-colors active:bg-gray-50 sm:gap-3 sm:px-4 sm:pt-3.5"
      >
        <span className="shrink-0 text-2xl leading-none" aria-hidden>
          🦴
        </span>
        <span className="min-w-0 flex-1 pr-5 font-heading text-sm font-bold leading-snug text-foreground sm:text-base">
          우리 댕댕이 맞춤 영양 간식 특가 보러가기
        </span>
        <span className="shrink-0 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm sm:px-4 sm:text-sm">
          보러가기
        </span>
      </button>

      <p className="px-3 pb-2.5 text-center text-[10px] leading-tight text-gray-400 sm:px-4 sm:pb-3 sm:text-xs">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를
        제공받습니다.
      </p>
    </div>
  )
}
