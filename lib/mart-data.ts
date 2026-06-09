import type { MartBrandInfo, Region, Store } from '@/lib/mart-types'

/** 서비스에서 지원하는 대형마트 브랜드 목록 */
export const MART_BRANDS: MartBrandInfo[] = [
  {
    id: 'emart',
    label: '이마트',
    accentClass: 'border-yellow-400 text-yellow-800',
    activeClass: 'bg-yellow-400 text-yellow-950 shadow-md',
    holidayRuleLabel: '매월 둘째·넷째 일요일 정기 휴무',
    holidayWeeks: [2, 4],
  },
  {
    id: 'homeplus',
    label: '홈플러스',
    accentClass: 'border-red-400 text-red-800',
    activeClass: 'bg-red-500 text-white shadow-md',
    holidayRuleLabel: '매월 둘째·넷째 일요일 정기 휴무',
    holidayWeeks: [2, 4],
  },
  {
    id: 'lottemart',
    label: '롯데마트',
    accentClass: 'border-rose-400 text-rose-800',
    activeClass: 'bg-rose-500 text-white shadow-md',
    holidayRuleLabel: '매월 둘째·넷째 일요일 정기 휴무',
    holidayWeeks: [2, 4],
  },
]

/** 주요 지역 목록 (뼈대용 샘플 — 추후 확장 가능) */
export const REGIONS: Region[] = [
  { id: 'seoul', name: '서울' },
  { id: 'gyeonggi', name: '경기' },
  { id: 'incheon', name: '인천' },
  { id: 'busan', name: '부산' },
  { id: 'daegu', name: '대구' },
  { id: 'gwangju', name: '광주' },
  { id: 'daejeon', name: '대전' },
  { id: 'ulsan', name: '울산' },
  { id: 'sejong', name: '세종' },
  { id: 'gangwon', name: '강원' },
  { id: 'chungbuk', name: '충북' },
  { id: 'chungnam', name: '충남' },
  { id: 'jeonbuk', name: '전북' },
  { id: 'jeonnam', name: '전남' },
  { id: 'gyeongbuk', name: '경북' },
  { id: 'gyeongnam', name: '경남' },
  { id: 'jeju', name: '제주' },
]

/**
 * 점포 샘플 데이터
 * 실제 서비스에서는 크롤링/API/DB 연동으로 대체합니다.
 */
export const STORES: Store[] = [
  // 이마트 — 서울
  { id: 'emart-gangnam', name: '강남점', regionId: 'seoul', brand: 'emart' },
  { id: 'emart-mokdong', name: '목동점', regionId: 'seoul', brand: 'emart' },
  { id: 'emart-seongsu', name: '성수점', regionId: 'seoul', brand: 'emart' },
  { id: 'emart-yeongdeungpo', name: '영등포점', regionId: 'seoul', brand: 'emart' },
  { id: 'emart-mapo', name: '마포점', regionId: 'seoul', brand: 'emart' },
  // 이마트 — 경기
  { id: 'emart-bundang', name: '분당점', regionId: 'gyeonggi', brand: 'emart' },
  { id: 'emart-suwon', name: '수원점', regionId: 'gyeonggi', brand: 'emart' },
  { id: 'emart-goyang', name: '고양점', regionId: 'gyeonggi', brand: 'emart' },
  { id: 'emart-yongin', name: '용인점', regionId: 'gyeonggi', brand: 'emart' },
  // 이마트 — 인천
  { id: 'emart-songdo', name: '송도점', regionId: 'incheon', brand: 'emart' },
  { id: 'emart-bupyeong', name: '부평점', regionId: 'incheon', brand: 'emart' },

  // 홈플러스 — 서울
  { id: 'homeplus-gangnam', name: '강남점', regionId: 'seoul', brand: 'homeplus' },
  { id: 'homeplus-wangsimni', name: '왕십리점', regionId: 'seoul', brand: 'homeplus' },
  { id: 'homeplus-mokdong', name: '목동점', regionId: 'seoul', brand: 'homeplus' },
  // 홈플러스 — 경기
  { id: 'homeplus-bundang', name: '분당점', regionId: 'gyeonggi', brand: 'homeplus' },
  { id: 'homeplus-suwon', name: '수원점', regionId: 'gyeonggi', brand: 'homeplus' },
  // 홈플러스 — 인천
  { id: 'homeplus-incheon', name: '인천점', regionId: 'incheon', brand: 'homeplus' },

  // 롯데마트 — 서울
  { id: 'lottemart-jamsil', name: '잠실점', regionId: 'seoul', brand: 'lottemart' },
  { id: 'lottemart-guro', name: '구로점', regionId: 'seoul', brand: 'lottemart' },
  { id: 'lottemart-mapo', name: '마포점', regionId: 'seoul', brand: 'lottemart' },
  // 롯데마트 — 경기
  { id: 'lottemart-bundang', name: '분당점', regionId: 'gyeonggi', brand: 'lottemart' },
  { id: 'lottemart-pangyo', name: '판교점', regionId: 'gyeonggi', brand: 'lottemart' },
  // 롯데마트 — 인천
  { id: 'lottemart-songdo', name: '송도점', regionId: 'incheon', brand: 'lottemart' },
]

/** 브랜드 ID로 브랜드 정보 조회 */
export function getBrandInfo(brandId: string) {
  return MART_BRANDS.find((brand) => brand.id === brandId)
}

/** 브랜드 + 지역에 해당하는 점포 목록 필터 */
export function getStoresByBrandAndRegion(brand: string, regionId: string) {
  return STORES.filter(
    (store) => store.brand === brand && store.regionId === regionId,
  )
}

/** 점포 ID로 점포 조회 */
export function getStoreById(storeId: string) {
  return STORES.find((store) => store.id === storeId)
}

/** 지역 ID로 지역명 조회 */
export function getRegionName(regionId: string) {
  return REGIONS.find((region) => region.id === regionId)?.name ?? regionId
}
