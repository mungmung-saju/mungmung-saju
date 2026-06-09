'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, Cake, Clock } from 'lucide-react'
import { Field, TextField, SelectField } from '@/components/form-fields'
import { PageHeader } from '@/components/page-header'
import { SubmitButton } from '@/components/submit-button'
import { saveSession } from '@/lib/storage'
import type { OwnerInput } from '@/lib/fortune'

const HOURS = [
  '자시 (23:00~01:00)',
  '축시 (01:00~03:00)',
  '인시 (03:00~05:00)',
  '묘시 (05:00~07:00)',
  '진시 (07:00~09:00)',
  '사시 (09:00~11:00)',
  '오시 (11:00~13:00)',
  '미시 (13:00~15:00)',
  '신시 (15:00~17:00)',
  '유시 (17:00~19:00)',
  '술시 (19:00~21:00)',
  '해시 (21:00~23:00)',
]

export default function OwnerFortunePage() {
  const router = useRouter()
  const [timeUnknown, setTimeUnknown] = useState(false)
  const [birth, setBirth] = useState('')
  const [time, setTime] = useState('')

  const isValid = birth !== '' && (timeUnknown || time !== '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    const data: OwnerInput = { birth, time, timeUnknown }
    saveSession('owner', data)
    router.push('/owner/result')
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader
        backHref="/"
        title={
          <>
            <Sparkles className="size-5 text-amber-400" />
            주인 사주보기
          </>
        }
      />

      <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
        생년월일로 알아보는
        <br />
        나의 타고난 기질과 행운 포인트
      </p>

      <form className="mt-6 flex flex-col gap-6" onSubmit={handleSubmit}>
        <section className="flex flex-col gap-4 rounded-3xl border border-border bg-card/60 p-5">
          <h2 className="flex items-center gap-2 font-heading text-base text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-accent text-lg"
              aria-hidden="true"
            >
              🙋‍♀️
            </span>
            나의 정보
          </h2>

          <Field
            label="생년월일"
            htmlFor="owner-birth"
            icon={<Cake className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="owner-birth"
              type="date"
              value={birth}
              onChange={(e) => setBirth(e.target.value)}
              required
            />
          </Field>

          <Field
            label="태어난 시간"
            htmlFor="owner-time"
            icon={<Clock className="size-4 text-muted-foreground" />}
          >
            <SelectField
              id="owner-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              disabled={timeUnknown}
              required={!timeUnknown}
            >
              <option value="" disabled>
                태어난 시간을 선택해 주세요
              </option>
              {HOURS.map((hour) => (
                <option key={hour} value={hour}>
                  {hour}
                </option>
              ))}
            </SelectField>
            <label
              htmlFor="owner-time-unknown"
              className="mt-1 flex cursor-pointer items-center gap-2 px-1 text-sm text-muted-foreground"
            >
              <input
                id="owner-time-unknown"
                type="checkbox"
                checked={timeUnknown}
                onChange={(e) => {
                  setTimeUnknown(e.target.checked)
                  if (e.target.checked) setTime('')
                }}
                className="size-4 rounded border-border text-primary accent-[oklch(0.72_0.16_55)]"
              />
              태어난 시간을 몰라요
            </label>
          </Field>
        </section>

        <SubmitButton disabled={!isValid} icon={<Sparkles className="size-5" />}>
          나의 사주 결과 보기
        </SubmitButton>
      </form>
    </main>
  )
}
