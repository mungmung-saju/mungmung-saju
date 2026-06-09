import type { HolidayStatus, MartBrandInfo } from '@/lib/mart-types'

/** Date를 '6월 8일 (일)' 형식으로 포맷 */
function formatHolidayDate(date: Date): string {
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()]
  return `${month}월 ${day}일 (${weekday})`
}

/** 같은 날짜인지 비교 (시·분·초 무시) */
function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

/**
 * 특정 연·월의 n번째 일요일 Date 반환
 * @param year 연도
 * @param month 0-indexed 월
 * @param nth 1부터 시작하는 n번째 일요일
 */
function getNthSunday(year: number, month: number, nth: number): Date | null {
  const firstDay = new Date(year, month, 1)
  const firstDayWeekday = firstDay.getDay()
  const daysUntilFirstSunday = firstDayWeekday === 0 ? 0 : 7 - firstDayWeekday
  const firstSundayDate = 1 + daysUntilFirstSunday
  const targetDate = firstSundayDate + (nth - 1) * 7

  const result = new Date(year, month, targetDate)
  // 해당 월을 벗어나면 null (예: 5번째 일요일이 없는 달)
  if (result.getMonth() !== month) return null
  return result
}

/**
 * 브랜드 정기 휴무 규칙(둘째·넷째 일요일)에 따라
 * 이번 달 정기 휴무일 목록을 계산합니다.
 */
export function getMonthlyRegularHolidays(
  brand: MartBrandInfo,
  referenceDate: Date = new Date(),
): Date[] {
  const year = referenceDate.getFullYear()
  const month = referenceDate.getMonth()

  return brand.holidayWeeks
    .map((week) => getNthSunday(year, month, week))
    .filter((date): date is Date => date !== null)
}

/**
 * 선택된 마트의 휴무일 상태를 계산합니다.
 * 실제 서비스에서는 점포별 예외 휴무, 공휴일 영업 등을 추가로 반영합니다.
 */
export function getHolidayStatus(
  brand: MartBrandInfo,
  referenceDate: Date = new Date(),
): HolidayStatus {
  const monthlyHolidays = getMonthlyRegularHolidays(brand, referenceDate)
  const monthlyHolidayLabels = monthlyHolidays.map(formatHolidayDate)
  const isClosedToday = monthlyHolidays.some((date) =>
    isSameDay(date, referenceDate),
  )

  const todayWeekday = ['일', '월', '화', '수', '목', '금', '토'][
    referenceDate.getDay()
  ]

  if (isClosedToday) {
    return {
      isClosedToday: true,
      monthlyHolidays,
      monthlyHolidayLabels,
      todayStatusLabel: '오늘 휴무',
      todayStatusDescription: `${brand.label} 정기 휴무일입니다. 장보기 전에 미리 확인하세요!`,
    }
  }

  return {
    isClosedToday: false,
    monthlyHolidays,
    monthlyHolidayLabels,
    todayStatusLabel: '영업 중',
    todayStatusDescription: `오늘(${todayWeekday})은 정상 영업합니다. 즐거운 장보기 되세요!`,
  }
}
