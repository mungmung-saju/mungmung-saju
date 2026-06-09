'use client'

import { cn } from '@/lib/utils'
import type { MartBrand } from '@/lib/mart-types'
import { MART_BRANDS } from '@/lib/mart-data'

interface MartBrandTabsProps {
  /** 현재 선택된 브랜드 */
  selectedBrand: MartBrand
  /** 브랜드 변경 핸들러 */
  onBrandChange: (brand: MartBrand) => void
}

/**
 * [이마트] [홈플러스] [롯데마트] 브랜드 탭 선택 UI
 * 선택 시 해당 마트 정보로 전환됩니다.
 */
export function MartBrandTabs({
  selectedBrand,
  onBrandChange,
}: MartBrandTabsProps) {
  return (
    <section aria-label="대형마트 브랜드 선택">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
        마트 브랜드
      </h2>
      <div className="flex gap-2">
        {MART_BRANDS.map((brand) => {
          const isSelected = selectedBrand === brand.id

          return (
            <button
              key={brand.id}
              type="button"
              onClick={() => onBrandChange(brand.id)}
              aria-pressed={isSelected}
              className={cn(
                'flex-1 rounded-2xl border-2 px-3 py-3 text-center text-sm font-bold transition-all',
                isSelected
                  ? brand.activeClass
                  : cn('bg-white hover:bg-gray-50', brand.accentClass),
              )}
            >
              {brand.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}
