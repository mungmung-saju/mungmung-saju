'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Home,
  Sparkles,
  Star,
  Palette,
  Hash,
  Loader2,
  PawPrint,
} from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { calculateOwnerFortune } from '@/lib/fortune'
import type { OwnerInput, OwnerResult } from '@/lib/fortune'
import { loadSession } from '@/lib/storage'

export default function OwnerResultPage() {
  const router = useRouter()
  const [result, setResult] = useState<OwnerResult | null>(null)

  useEffect(() => {
    const data = loadSession<OwnerInput>('owner')
    if (!data) {
      router.replace('/owner')
      return
    }
    setResult(calculateOwnerFortune(data))
  }, [router])

  if (!result) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader backHref="/owner" title="나의 타고난 사주 결과" />

      <div className="mt-4 flex flex-col gap-5">
        <section className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-b from-accent to-primary px-6 py-8 text-center shadow-sm">
          <div
            className="pointer-events-none absolute inset-0 flex items-start justify-between px-4 pt-3 text-2xl opacity-70"
            aria-hidden="true"
          >
            <span>✨</span>
            <span>🌟</span>
          </div>

          <p className="font-heading text-base text-primary-foreground/80">
            주인님의 사주 유형
          </p>
          <p className="mt-3 text-balance font-heading text-2xl leading-relaxed text-primary-foreground">
            {result.title}
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-heading text-base text-card-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-accent text-lg"
              aria-hidden="true"
            >
              🙋‍♀️
            </span>
            타고난 기질
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {result.personality}
          </p>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2 rounded-[1.75rem] border border-border bg-card p-4 shadow-sm">
            <h3 className="flex items-center gap-1.5 font-heading text-sm text-card-foreground">
              <Star className="size-4 text-amber-400" />
              강점
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {result.strength}
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-[1.75rem] border border-border bg-card p-4 shadow-sm">
            <h3 className="flex items-center gap-1.5 font-heading text-sm text-card-foreground">
              <Sparkles className="size-4 text-rose-400" />
              주의점
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {result.weakness}
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <h2 className="font-heading text-base text-card-foreground">
            오늘의 행운 포인트
          </h2>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 rounded-2xl bg-secondary/60 px-4 py-3 text-sm text-foreground">
              <Palette className="size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
              <span>
                <strong className="font-semibold">행운의 색:</strong>{' '}
                {result.luckyColor}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl bg-secondary/60 px-4 py-3 text-sm text-foreground">
              <Hash className="size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
              <span>
                <strong className="font-semibold">행운의 숫자:</strong>{' '}
                {result.luckyNumber}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-primary/40 p-3 text-sm leading-relaxed text-foreground">
            <PawPrint className="mt-0.5 size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
            <span>
              <strong className="font-semibold">멍멍 조언:</strong> {result.advice}
            </span>
          </div>
        </section>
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
