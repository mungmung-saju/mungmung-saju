import { MartChecker } from '@/components/mart/mart-checker'

/**
 * 메인 페이지 — 대형마트 휴무일 조회 + 쿠팡프레시 전환
 */
export default function Page() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-lg bg-gradient-to-b from-sky-50/80 to-white px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
      {/* 사이트 헤더 */}
      <header className="mb-8 text-center">
        <span
          className="mb-3 inline-flex size-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-md"
          aria-hidden
        >
          🛒
        </span>
        <h1 className="font-heading text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
          오늘 마트 쉬나요?
        </h1>
        <p className="mt-1.5 text-sm font-medium text-sky-600">
          대형마트 휴무일 &amp; 장보기
        </p>
        <p className="mx-auto mt-3 max-w-sm text-pretty text-xs leading-relaxed text-gray-500">
          이마트·홈플러스·롯데마트 정기 휴무일을 확인하고,
          <br />
          마트가 쉬는 날엔 쿠팡프레시로 편하게 장보세요.
        </p>
      </header>

      {/* 핵심 기능 UI */}
      <MartChecker />
    </main>
  )
}
