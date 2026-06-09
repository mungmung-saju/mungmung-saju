'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toPng } from 'html-to-image'
import {
  PawPrint,
  Camera,
  Home,
  Sparkles,
  Heart,
  Loader2,
} from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { RichText } from '@/components/rich-text'
import { calculateCompatibility } from '@/lib/fortune'
import type { CompatibilityInput, CompatibilityResult } from '@/lib/fortune'
import { loadSession } from '@/lib/storage'

export default function CompatibilityResultPage() {
  const router = useRouter()
  const captureRef = useRef<HTMLDivElement>(null)
  const [saving, setSaving] = useState(false)
  const [input, setInput] = useState<CompatibilityInput | null>(null)
  const [result, setResult] = useState<CompatibilityResult | null>(null)

  useEffect(() => {
    const data = loadSession<CompatibilityInput>('compatibility')
    if (!data) {
      router.replace('/compatibility')
      return
    }
    setInput(data)
    setResult(calculateCompatibility(data))
  }, [router])

  async function handleSave() {
    if (!captureRef.current || !input) return
    setSaving(true)
    try {
      const dataUrl = await toPng(captureRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#f7efda',
      })
      const link = document.createElement('a')
      link.download = `${input.dogName}와_나의_궁합결과.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('이미지 저장 실패:', err)
    } finally {
      setSaving(false)
    }
  }

  if (!input || !result) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader
        backHref="/compatibility"
        title={`${input.dogName}와 나의 찰떡 궁합 결과`}
      />

      <div
        ref={captureRef}
        className="mt-4 flex flex-col gap-5 rounded-[2rem] bg-background p-4"
      >
        <section className="relative overflow-hidden rounded-[1.75rem] border border-border bg-gradient-to-b from-primary to-accent px-6 py-8 text-center shadow-sm">
          <div
            className="pointer-events-none absolute inset-0 flex items-start justify-between px-4 pt-3 text-2xl opacity-70"
            aria-hidden="true"
          >
            <span>🎉</span>
            <span>🎊</span>
          </div>

          <p className="font-heading text-base text-primary-foreground/80">
            우리의 궁합 점수는
          </p>
          <div className="mt-2 flex items-end justify-center gap-1">
            <span className="font-heading text-7xl leading-none text-primary-foreground">
              {result.score}
            </span>
            <span className="mb-2 font-heading text-2xl text-primary-foreground">
              점!
            </span>
          </div>

          <div
            className="mt-3 flex items-center justify-center gap-2 text-2xl"
            aria-hidden="true"
          >
            <span>🐶</span>
            <Heart className="size-6 fill-rose-400 text-rose-400" />
            <span>🙋‍♀️</span>
          </div>

          <p className="mt-4 text-balance font-heading text-lg leading-relaxed text-primary-foreground">
            {result.title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < result.title.split('\n').length - 1 && <br />}
              </span>
            ))}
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
            {input.dogName}의 타고난 멍멍 사주
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <RichText text={result.dogPersonality} />
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-heading text-base text-card-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-accent text-lg"
              aria-hidden="true"
            >
              🤝
            </span>
            주인님과의 케미스트리
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <RichText text={result.chemistry} />
          </p>
          <div className="flex items-start gap-2 rounded-2xl bg-secondary/60 p-3 text-sm leading-relaxed text-foreground">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-[oklch(0.72_0.16_55)]" />
            <span>
              <strong className="font-semibold">조심할 점:</strong> {result.tip}
            </span>
          </div>
        </section>

        <p className="flex items-center justify-center gap-1 pb-1 font-heading text-xs text-muted-foreground">
          <PawPrint className="size-3" />
          멍멍사주
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="flex flex-1 items-center justify-center gap-2 rounded-3xl bg-[oklch(0.72_0.16_55)] px-4 py-4 font-heading text-base text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.99] disabled:opacity-70"
        >
          {saving ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Camera className="size-5" />
          )}
          {saving ? '저장 중...' : '이미지로 저장'}
        </button>
        <Link
          href="/"
          className="flex flex-1 items-center justify-center gap-2 rounded-3xl border border-border bg-card px-4 py-4 font-heading text-base text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary active:translate-y-0"
        >
          <Home className="size-5" />
          메인으로
        </Link>
      </div>
    </main>
  )
}
