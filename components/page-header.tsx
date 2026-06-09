import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  backHref: string
  title: ReactNode
}

export function PageHeader({ backHref, title }: PageHeaderProps) {
  return (
    <header className="relative flex items-center justify-center py-2">
      <Link
        href={backHref}
        aria-label="뒤로 가기"
        className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors hover:bg-secondary"
      >
        <ChevronLeft className="size-5" />
      </Link>
      <h1 className="flex items-center gap-1.5 text-balance text-center font-heading text-xl text-foreground">
        {title}
      </h1>
    </header>
  )
}
