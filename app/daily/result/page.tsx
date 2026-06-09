'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Home,
  Clover,
  Sparkles,
  AlertCircle,
  Gift,
  Loader2,
  PawPrint,
} from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { calculateDailyFortune } from '@/lib/fortune'
import type { DailyInput, DailyResult } from '@/lib/fortune'
import { loadSession } from '@/lib/storage'

export default function DailyResultPage() {
  const router = useRouter()
  const [input, setInput] = useState<DailyInput | null>(null)
  const [result, setResult] = useState<DailyResult | null>(null)

  useEffect(() => {
    const data = loadSession<DailyInput>('daily')
    if (!data) {
      router.replace('/daily')
      return
    }
    setInput(data)
    setResult(calculateDailyFortune(data))
  }, [router])

  if (!input || !result) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    )
  }

  const today = new Date().toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
  })

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader backHref="/daily" title={`${today} 오늘의 운세`} />

      <div className="mt-4 flex flex-col gap-5">
        <section className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-b from-primary to-secondary px-6 py-8 text-center shadow-sm">
          <div
            className="pointer-events-none absolute inset-0 flex items-start justify-between px-4 pt-3 text-2xl opacity-70"
            aria-hidden="true"
          >
            <span>🍀</span>
            <span>☀️</span>
          </div>

          <p className="font-heading text-base text-primary-foreground/80">
            오늘의 종합 행운 지수
          </p>
          <div className="mt-2 flex items-end justify-center gap-1">
            <span className="font-heading text-7xl leading-none text-primary-foreground">
              {result.totalLuck}
            </span>
            <span className="mb-2 font-heading text-2xl text-primary-foreground">
              점
            </span>
          </div>

          <div className="mt-4 flex justify-center gap-6">
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl" aria-hidden="true">
                🙋‍♀️
              </span>
              <span className="font-heading text-sm text-primary-foreground/80">
                주인님
              </span>
              <span className="font-heading text-xl text-primary-foreground">
                {result.ownerLuck}점
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl" aria-hidden="true">
                🐶
              </span>
              <span className="font-heading text-sm text-primary-foreground/80">
                {input.dogName}
              </span>
              <span className="font-heading text-xl text-primary-foreground">
                {result.dogLuck}점
              </span>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-heading text-base text-card-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-accent text-lg"
              aria-hidden="true"
            >
              🙋‍♀️
            </span>
            주인님의 오늘
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {result.ownerMessage}
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-heading text-base text-card-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-secondary text-lg"
              aria-hidden="true"
            >
              🐶
            </span>
            {input.dogName}의 오늘
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {result.dogMessage}
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 rounded-2xl bg-primary/40 px-4 py-3 text-sm text-foreground">
            <Gift className="size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
            <span>
              <strong className="font-semibold">행운 아이템:</strong>{' '}
              {result.luckyItem}
            </span>
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-secondary/60 p-3 text-sm leading-relaxed text-foreground">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
            <span>
              <strong className="font-semibold">오늘의 주의:</strong>{' '}
              {result.caution}
            </span>
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-accent/50 p-3 text-sm leading-relaxed text-foreground">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
            <span>
              <strong className="font-semibold">행운 팁:</strong> {input.dogName}
              와 함께 햇살 좋은 곳에서 5분만 눈을 맞춰보세요. 오늘의 행운이
              배가 될 거예요!
            </span>
          </div>
        </section>

        <p className="flex items-center justify-center gap-1 pb-1 font-heading text-xs text-muted-foreground">
          <PawPrint className="size-3" />
          멍멍사주
        </p>
      </div>

      <Link
        href="/"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-3xl border border-border bg-card px-4 py-4 font-heading text-base text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary active:translate-y-0"
      >
        <Home className="size-5" />
        메인으로
      </Link>
    </main>
  )
}
