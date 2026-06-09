'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PawPrint, Dog, Tag, Cake, Clock } from 'lucide-react'
import { Field, TextField, SelectField } from '@/components/form-fields'
import { PageHeader } from '@/components/page-header'
import { SubmitButton } from '@/components/submit-button'
import { saveSession } from '@/lib/storage'
import type { CompatibilityInput } from '@/lib/fortune'

const DOG_BREEDS = [
  '말티즈',
  '푸들',
  '포메라니안',
  '시츄',
  '비숑 프리제',
  '닥스훈트',
  '치와와',
  '진돗개',
  '웰시코기',
  '골든 리트리버',
  '래브라도 리트리버',
  '보더콜리',
  '시바견',
  '믹스견',
  '기타',
]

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

export default function CompatibilityPage() {
  const router = useRouter()
  const [dogTimeUnknown, setDogTimeUnknown] = useState(false)
  const [ownerTimeUnknown, setOwnerTimeUnknown] = useState(false)
  const [dogName, setDogName] = useState('')
  const [dogBreed, setDogBreed] = useState('')
  const [dogBirth, setDogBirth] = useState('')
  const [dogTime, setDogTime] = useState('')
  const [ownerBirth, setOwnerBirth] = useState('')
  const [ownerTime, setOwnerTime] = useState('')

  const isValid =
    dogName.trim() !== '' &&
    dogBreed !== '' &&
    dogBirth !== '' &&
    ownerBirth !== '' &&
    (dogTimeUnknown || dogTime !== '') &&
    (ownerTimeUnknown || ownerTime !== '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    const data: CompatibilityInput = {
      dogName: dogName.trim(),
      dogBreed,
      dogBirth,
      dogTime,
      dogTimeUnknown,
      ownerBirth,
      ownerTime,
      ownerTimeUnknown,
    }
    saveSession('compatibility', data)
    router.push('/compatibility/result')
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-6">
      <PageHeader
        backHref="/"
        title={
          <>
            <PawPrint className="size-5 text-primary-foreground/70" />
            우리 댕댕이 정보 입력
          </>
        }
      />

      <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
        우리 강아지와 나의 정보를 알려주면
        <br />
        찰떡 궁합을 알아봐 드려요
      </p>

      <form className="mt-6 flex flex-col gap-6" onSubmit={handleSubmit}>
        <section className="flex flex-col gap-4 rounded-3xl border border-border bg-card/60 p-5">
          <h2 className="flex items-center gap-2 font-heading text-base text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-secondary text-lg"
              aria-hidden="true"
            >
              🐶
            </span>
            우리 댕댕이
          </h2>

          <Field
            label="강아지 이름"
            htmlFor="dog-name"
            icon={<Dog className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="dog-name"
              placeholder="예) 초코"
              autoComplete="off"
              value={dogName}
              onChange={(e) => setDogName(e.target.value)}
              required
            />
          </Field>

          <Field
            label="견종"
            htmlFor="dog-breed"
            icon={<Tag className="size-4 text-muted-foreground" />}
          >
            <SelectField
              id="dog-breed"
              value={dogBreed}
              onChange={(e) => setDogBreed(e.target.value)}
              required
            >
              <option value="" disabled>
                견종을 선택해 주세요
              </option>
              {DOG_BREEDS.map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </SelectField>
          </Field>

          <Field
            label="생년월일"
            htmlFor="dog-birth"
            icon={<Cake className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="dog-birth"
              type="date"
              value={dogBirth}
              onChange={(e) => setDogBirth(e.target.value)}
              required
            />
          </Field>

          <Field
            label="태어난 시간"
            htmlFor="dog-time"
            icon={<Clock className="size-4 text-muted-foreground" />}
          >
            <SelectField
              id="dog-time"
              value={dogTime}
              onChange={(e) => setDogTime(e.target.value)}
              disabled={dogTimeUnknown}
              required={!dogTimeUnknown}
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
            <TimeUnknownCheckbox
              id="dog-time-unknown"
              checked={dogTimeUnknown}
              onChange={(v) => {
                setDogTimeUnknown(v)
                if (v) setDogTime('')
              }}
            />
          </Field>
        </section>

        <section className="flex flex-col gap-4 rounded-3xl border border-border bg-card/60 p-5">
          <h2 className="flex items-center gap-2 font-heading text-base text-foreground">
            <span
              className="flex size-9 items-center justify-center rounded-xl bg-accent text-lg"
              aria-hidden="true"
            >
              🙋‍♀️
            </span>
            나(주인) 정보
          </h2>

          <Field
            label="생년월일"
            htmlFor="owner-birth"
            icon={<Cake className="size-4 text-muted-foreground" />}
          >
            <TextField
              id="owner-birth"
              type="date"
              value={ownerBirth}
              onChange={(e) => setOwnerBirth(e.target.value)}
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
              value={ownerTime}
              onChange={(e) => setOwnerTime(e.target.value)}
              disabled={ownerTimeUnknown}
              required={!ownerTimeUnknown}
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
            <TimeUnknownCheckbox
              id="owner-time-unknown"
              checked={ownerTimeUnknown}
              onChange={(v) => {
                setOwnerTimeUnknown(v)
                if (v) setOwnerTime('')
              }}
            />
          </Field>
        </section>

        <SubmitButton disabled={!isValid} icon={<PawPrint className="size-5" />}>
          찰떡 궁합 결과 보기
        </SubmitButton>
      </form>
    </main>
  )
}

function TimeUnknownCheckbox({
  id,
  checked,
  onChange,
}: {
  id: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <label
      htmlFor={id}
      className="mt-1 flex cursor-pointer items-center gap-2 px-1 text-sm text-muted-foreground"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 rounded border-border text-primary accent-[oklch(0.72_0.16_55)]"
      />
      태어난 시간을 몰라요
    </label>
  )
}
