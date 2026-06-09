'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Clover, Dog, Cake } from 'lucide-react'
import { Field, TextField } from '@/components/form-fields'
import { PageHeader } from '@/components/page-header'
import { SubmitButton } from '@/components/submit-button'
import { saveSession } from '@/lib/storage'
import type { DailyInput } from '@/lib/fortune'

export default function DailyFortunePage() {
  const router = useRouter()
  const [dogName, setDogName] = useState('')
  const [ownerBirth, setOwnerBirth] = useState('')

  const isValid = dogName.trim() !== '' && ownerBirth !== ''

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    const data: DailyInput = {
      dogName: dogName.trim(),
      ownerBirth,
    }
    saveSession('daily', data)
    router.push('/daily/result')
  }

  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader
        backHref="/"
        title={
          <>
            <Clover className="size-5 text-green-500" />
            오늘의 운세
          </>
        }
      />

      <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
        {today}
        <br />
        나와 반려견의 행운 지수를 알아봐요
      </p>

      <form className="mt-6 flex flex-col gap-6" onSubmit={handleSubmit}>
        <section className="flex flex-col gap-4 rounded-3xl border border-border bg-card/60 p-5">
          <h2 className="flex items-center gap-2 font-heading text-base text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-primary text-lg"
              aria-hidden="true"
            >
              🍀
            </span>
            오늘의 행운 체크
          </h2>

          <Field
            label="강아지 이름"
            htmlFor="daily-dog-name"
            icon={<Dog className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="daily-dog-name"
              placeholder="예) 초코"
              autoComplete="off"
              value={dogName}
              onChange={(e) => setDogName(e.target.value)}
              required
            />
          </Field>

          <Field
            label="주인 생년월일"
            htmlFor="daily-owner-birth"
            icon={<Cake className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="daily-owner-birth"
              type="date"
              value={ownerBirth}
              onChange={(e) => setOwnerBirth(e.target.value)}
              required
            />
          </Field>
        </section>

        <SubmitButton disabled={!isValid} icon={<Clover className="size-5" />}>
          오늘의 운세 보기
        </SubmitButton>
      </form>
    </main>
  )
}
