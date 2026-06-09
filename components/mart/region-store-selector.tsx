'use client'

import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Region, Store } from '@/lib/mart-types'
import { REGIONS } from '@/lib/mart-data'

interface RegionStoreSelectorProps {
  /** 현재 선택된 지역 ID */
  selectedRegionId: string
  /** 지역 변경 핸들러 */
  onRegionChange: (regionId: string) => void
  /** 현재 선택된 점포 ID */
  selectedStoreId: string | null
  /** 점포 변경 핸들러 */
  onStoreChange: (storeId: string) => void
  /** 검색어 */
  searchQuery: string
  /** 검색어 변경 핸들러 */
  onSearchChange: (query: string) => void
  /** 현재 브랜드·지역에 해당하는 점포 목록 (검색 필터 적용 전) */
  availableStores: Store[]
}

/**
 * 지역 선택 + 점포 검색/선택 UI
 * 서울·경기·인천 등 대형 지역을 고른 뒤 세부 점포를 검색하거나 탭으로 선택합니다.
 */
export function RegionStoreSelector({
  selectedRegionId,
  onRegionChange,
  selectedStoreId,
  onStoreChange,
  searchQuery,
  onSearchChange,
  availableStores,
}: RegionStoreSelectorProps) {
  // 검색어로 점포명 필터링
  const filteredStores = availableStores.filter((store) =>
    store.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  )

  return (
    <section aria-label="지역 및 점포 선택" className="space-y-4">
      {/* 지역 선택 — 가로 스크롤 칩 */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          지역 선택
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {REGIONS.map((region: Region) => {
            const isSelected = selectedRegionId === region.id

            return (
              <button
                key={region.id}
                type="button"
                onClick={() => onRegionChange(region.id)}
                aria-pressed={isSelected}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  isSelected
                    ? 'border-sky-500 bg-sky-500 text-white shadow-sm'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300 hover:bg-sky-50',
                )}
              >
                {region.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* 점포 검색 */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          점포 검색
        </h2>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400"
            aria-hidden
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="예: 강남점, 분당점"
            className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm shadow-sm outline-none transition-colors placeholder:text-gray-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
          />
        </div>
      </div>

      {/* 점포 목록 — 검색 결과 또는 전체 목록 */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
          점포 선택
          <span className="ml-1.5 font-normal text-gray-400">
            ({filteredStores.length}개)
          </span>
        </h2>

        {filteredStores.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
            {availableStores.length === 0
              ? '이 지역에 등록된 점포가 없습니다. 다른 지역을 선택해 주세요.'
              : '검색 결과가 없습니다. 점포명을 다시 입력해 주세요.'}
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {filteredStores.map((store) => {
              const isSelected = selectedStoreId === store.id

              return (
                <li key={store.id}>
                  <button
                    type="button"
                    onClick={() => onStoreChange(store.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'w-full rounded-xl border px-3 py-3 text-left text-sm font-semibold transition-all',
                      isSelected
                        ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm ring-2 ring-sky-200'
                        : 'border-gray-200 bg-white text-gray-800 hover:border-sky-300 hover:bg-sky-50/50',
                    )}
                  >
                    {store.name}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
