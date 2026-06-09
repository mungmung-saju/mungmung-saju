import type { ReactNode } from 'react'

interface SubmitButtonProps {
  children: ReactNode
  icon?: ReactNode
  disabled?: boolean
}

export function SubmitButton({ children, icon, disabled }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-2 flex w-full items-center justify-center gap-2 rounded-3xl bg-[oklch(0.72_0.16_55)] px-6 py-4 font-heading text-lg text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
      {icon}
    </button>
  )
}
