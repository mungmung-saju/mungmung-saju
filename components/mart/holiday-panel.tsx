import { CalendarDays, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { HolidayStatus, MartBrandInfo } from '@/lib/mart-types'

interface HolidayPanelProps {
  /** 선택된 브랜드 정보 */
  brand: MartBrandInfo
  /** 선택된 점포명 (없으면 브랜드 기본 안내) */
  storeName?: string
  /** 휴무일 계산 결과 */
  status: HolidayStatus
}

/**
 * 휴무일 안내 패널
 * 이번 달 정기 휴무일과 오늘 영업 여부를 크고 직관적으로 표시합니다.
 */
export function HolidayPanel({ brand, storeName, status }: HolidayPanelProps) {
  const { isClosedToday, monthlyHolidayLabels, todayStatusLabel, todayStatusDescription } =
    status

  return (
    <section
      aria-label="휴무일 안내"
      className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg"
    >
      {/* 선택된 점포/브랜드 헤더 */}
      <div className="border-b border-gray-100 bg-gray-50 px-5 py-4">
        <p className="text-xs font-medium text-gray-500">조회 중인 마트</p>
        <p className="mt-0.5 font-heading text-xl font-bold text-gray-900">
          {brand.label}
          {storeName ? ` ${storeName}` : ''}
        </p>
      </div>

      {/* 오늘 영업 상태 — 가장 크게 강조 */}
      <div
        className={cn(
          'flex flex-col items-center justify-center px-5 py-10 text-center',
          isClosedToday
            ? 'bg-gradient-to-b from-red-50 to-white'
            : 'bg-gradient-to-b from-emerald-50 to-white',
        )}
      >
        <span
          className={cn(
            'mb-3 flex size-16 items-center justify-center rounded-full text-3xl',
            isClosedToday ? 'bg-red-100' : 'bg-emerald-100',
          )}
          aria-hidden
        >
          {isClosedToday ? '🚫' : '✅'}
        </span>
        <p
          className={cn(
            'font-heading text-4xl font-bold tracking-tight sm:text-5xl',
            isClosedToday ? 'text-red-600' : 'text-emerald-600',
          )}
        >
          {todayStatusLabel}
        </p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-600">
          {todayStatusDescription}
        </p>
      </div>

      {/* 이번 달 정기 휴무일 상세 */}
      <div className="space-y-4 border-t border-gray-100 px-5 py-5">
        <div className="flex items-start gap-3">
          <CalendarDays
            className="mt-0.5 size-5 shrink-0 text-sky-500"
            aria-hidden
          />
          <div>
            <h3 className="text-sm font-bold text-gray-800">
              이번 달 정기 휴무일
            </h3>
            <p className="mt-0.5 text-xs text-gray-500">
              {brand.holidayRuleLabel}
            </p>
            <ul className="mt-2 space-y-1">
              {monthlyHolidayLabels.map((label) => (
                <li
                  key={label}
                  className="text-sm font-semibold text-gray-700"
                >
                  · {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-sky-50 px-4 py-3">
          <Clock className="mt-0.5 size-5 shrink-0 text-sky-600" aria-hidden />
          <p className="text-xs leading-relaxed text-sky-800">
            점포별 임시 휴무·리모델링 일정은 공식 홈페이지에서 추가 확인을
            권장합니다. 본 정보는 참고용이며 실제와 다를 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
