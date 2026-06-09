'use client'

/** 쿠팡 파트너스 제휴 링크 — 클릭 시 새 창으로 이동 */
const COUPANG_FRESH_LINK = 'https://link.coupang.com/a/ertZY8RfoG'

/**
 * 쿠팡프레시 장보기 전환 배너
 * 마트 휴무일 조회 결과 바로 아래에 배치하여 트래픽을 쿠팡프레시로 유도합니다.
 */
export function CoupangFreshBanner() {
  const handleClick = () => {
    window.open(COUPANG_FRESH_LINK, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      aria-label="쿠팡프레시 장보기 안내"
      className="overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 p-5 shadow-lg sm:p-6"
    >
      {/* 배너 메인 문구 */}
      <div className="flex items-start gap-3">
        <span className="shrink-0 text-3xl leading-none" aria-hidden>
          🛒
        </span>
        <p className="font-heading text-base font-bold leading-snug text-white sm:text-lg">
          앗, 오늘 가려던 마트가 쉬나요? 걱정 마세요! 내일 아침 필요한 삼겹살,
          달걀, 우유는 쿠팡프레시 새벽배송으로 지금 편리하게 장보세요!
        </p>
      </div>

      {/* CTA 버튼 */}
      <button
        type="button"
        onClick={handleClick}
        className="mt-5 w-full rounded-2xl bg-white px-4 py-4 text-center text-sm font-bold text-orange-600 shadow-md transition-transform active:scale-[0.98] sm:text-base"
      >
        쿠팡프레시로 1초 만에 장보러 가기 🛒
      </button>

      {/* 쿠팡 파트너스 필수 고지 문구 */}
      <p className="mt-4 text-center text-[11px] leading-relaxed text-orange-100 sm:text-xs">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를
        제공받습니다.
      </p>
    </section>
  )
}
