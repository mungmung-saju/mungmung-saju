import type { ReactNode } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface MenuButtonProps {
  emoji: string
  title: string
  description: string
  icon: ReactNode
  accentClass: string
  href?: string
}

export function MenuButton({
  emoji,
  title,
  description,
  icon,
  accentClass,
  href,
}: MenuButtonProps) {
  const className =
    'group flex w-full items-center gap-4 rounded-3xl border border-border bg-card p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99]'

  const inner = (
    <>
      <span
        className={`flex size-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${accentClass}`}
        aria-hidden="true"
      >
        {emoji}
      </span>
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-1.5 font-heading text-lg text-card-foreground">
          {icon}
          {title}
        </span>
        <span className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </>
  )

  if (href) {
    return (
      <Link href={href} className={className}>
        {inner}
      </Link>
    )
  }

  return (
    <button type="button" className={className}>
      {inner}
    </button>
  )
}
