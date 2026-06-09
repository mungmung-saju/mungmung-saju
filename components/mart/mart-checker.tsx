'use client'

import { useMemo, useState } from 'react'
import type { MartBrand } from '@/lib/mart-types'
import {
  getBrandInfo,
  getRegionName,
  getStoreById,
  getStoresByBrandAndRegion,
} from '@/lib/mart-data'
import { getHolidayStatus } from '@/lib/mart-holiday'
import { MartBrandTabs } from '@/components/mart/mart-brand-tabs'
import { RegionStoreSelector } from '@/components/mart/region-store-selector'
import { HolidayPanel } from '@/components/mart/holiday-panel'
import { CoupangFreshBanner } from '@/components/mart/coupang-fresh-banner'

/**
 * 마트 휴무일 조회 메인 컨테이너
 * 브랜드 → 지역 → 점포 선택 흐름과 결과 패널·수익화 배너를 한 화면에 구성합니다.
 */
export function MartChecker() {
  const [selectedBrand, setSelectedBrand] = useState<MartBrand>('emart')
  const [selectedRegionId, setSelectedRegionId] = useState('seoul')
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const brandInfo = getBrandInfo(selectedBrand)

  // 현재 브랜드·지역에 해당하는 점포 목록
  const availableStores = useMemo(
    () => getStoresByBrandAndRegion(selectedBrand, selectedRegionId),
    [selectedBrand, selectedRegionId],
  )

  // 선택된 점포 정보
  const selectedStore = selectedStoreId
    ? getStoreById(selectedStoreId)
    : availableStores[0] ?? null

  // 휴무일 상태 (브랜드 정기 휴무 규칙 기준)
  const holidayStatus = useMemo(() => {
    if (!brandInfo) return null
    return getHolidayStatus(brandInfo)
  }, [brandInfo])

  /** 브랜드 변경 시 점포·검색어 초기화 */
  const handleBrandChange = (brand: MartBrand) => {
    setSelectedBrand(brand)
    setSelectedStoreId(null)
    setSearchQuery('')
  }

  /** 지역 변경 시 점포·검색어 초기화 */
  const handleRegionChange = (regionId: string) => {
    setSelectedRegionId(regionId)
    setSelectedStoreId(null)
    setSearchQuery('')
  }

  if (!brandInfo || !holidayStatus) return null

  return (
    <div className="space-y-6">
      {/* 1. 브랜드 탭 */}
      <MartBrandTabs
        selectedBrand={selectedBrand}
        onBrandChange={handleBrandChange}
      />

      {/* 2. 지역 + 점포 선택 */}
      <RegionStoreSelector
        selectedRegionId={selectedRegionId}
        onRegionChange={handleRegionChange}
        selectedStoreId={selectedStore?.id ?? null}
        onStoreChange={setSelectedStoreId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        availableStores={availableStores}
      />

      {/* 3. 휴무일 안내 패널 — 선택 결과 */}
      <HolidayPanel
        brand={brandInfo}
        storeName={selectedStore?.name}
        status={holidayStatus}
      />

      {/* 4. 💰 수익화 배너 — 결과 바로 아래 배치 */}
      <CoupangFreshBanner />

      {/* 하단 안내 */}
      <footer className="pb-4 pt-2 text-center text-xs text-gray-400">
        {getRegionName(selectedRegionId)} · {brandInfo.label}{' '}
        {selectedStore?.name ?? '전체'} 휴무일 정보
      </footer>
    </div>
  )
}
