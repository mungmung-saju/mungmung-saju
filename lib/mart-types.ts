/** 대형마트 브랜드 식별자 */
export type MartBrand = 'emart' | 'homeplus' | 'lottemart'

/** 지역 정보 */
export interface Region {
  id: string
  name: string
}

/** 개별 점포 정보 */
export interface Store {
  id: string
  name: string
  regionId: string
  brand: MartBrand
}

/** 브랜드별 기본 휴무 규칙 (뼈대용 — 추후 API/DB로 교체 가능) */
export interface MartBrandInfo {
  id: MartBrand
  /** 화면에 표시할 브랜드명 */
  label: string
  /** 탭/강조 색상 (Tailwind 클래스) */
  accentClass: string
  /** 선택된 탭 배경 */
  activeClass: string
  /** 정기 휴무 설명 문구 */
  holidayRuleLabel: string
  /** 정기 휴무 계산 규칙 — 매월 둘째·넷째 일요일 */
  holidayWeeks: [2, 4]
}

/** 휴무일 계산 결과 */
export interface HolidayStatus {
  /** 오늘 휴무 여부 */
  isClosedToday: boolean
  /** 이번 달 정기 휴무일 Date 목록 */
  monthlyHolidays: Date[]
  /** 이번 달 정기 휴무일 포맷 문자열 (예: 6월 8일, 6월 22일) */
  monthlyHolidayLabels: string[]
  /** 오늘 영업 상태 문구 */
  todayStatusLabel: string
  /** 오늘 영업 상태 부가 설명 */
  todayStatusDescription: string
}
