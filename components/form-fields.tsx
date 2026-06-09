'use client'

import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  htmlFor?: string
  icon?: ReactNode
  children: ReactNode
}

export function Field({ label, htmlFor, icon, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1.5 px-1 font-heading text-sm text-foreground"
      >
        {icon}
        {label}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full rounded-2xl border border-border bg-card px-4 py-3 text-base text-card-foreground placeholder:text-muted-foreground/70 shadow-sm outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/40'

export function TextField(
  props: React.InputHTMLAttributes<HTMLInputElement>,
) {
  return <input className={inputClass} {...props} />
}

export function SelectField(
  props: React.SelectHTMLAttributes<HTMLSelectElement>,
) {
  return (
    <select className={`${inputClass} appearance-none`} {...props}>
      {props.children}
    </select>
  )
}
