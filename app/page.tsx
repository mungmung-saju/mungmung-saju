import { Heart, Sparkles, Clover, PawPrint } from 'lucide-react'
import { MenuButton } from '@/components/menu-button'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-10 pt-12">
      {/* 헤더 */}
      <header className="flex flex-col items-center gap-3 text-center">
        <span
          className="flex size-20 items-center justify-center rounded-full bg-primary text-5xl shadow-sm"
          aria-hidden="true"
        >
          🐾
        </span>
        <h1 className="font-heading text-3xl text-foreground">멍멍사주</h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          우리 강아지와 나의 인연,
          <br />
          오늘의 운세까지 귀엽게 알아봐요
        </p>
      </header>

      {/* 메뉴 버튼들 */}
      <section className="mt-10 flex flex-col gap-4" aria-label="메뉴">
        <MenuButton
          emoji="🐶"
          title="강아지와의 궁합"
          description="우리 댕댕이와 나의 찰떡 궁합 점수는?"
          icon={<Heart className="size-4 text-rose-400" />}
          accentClass="bg-secondary"
          href="/compatibility"
        />
        <MenuButton
          emoji="🙋‍♀️"
          title="주인 사주보기"
          description="생년월일로 알아보는 나의 타고난 기질"
          icon={<Sparkles className="size-4 text-amber-400" />}
          accentClass="bg-accent"
          href="/owner"
        />
        <MenuButton
          emoji="🍀"
          title="오늘의 운세"
          description="오늘 하루 나와 반려견의 행운 지수"
          icon={<Clover className="size-4 text-green-500" />}
          accentClass="bg-primary"
          href="/daily"
        />
      </section>

      {/* 푸터 */}
      <footer className="mt-auto flex items-center justify-center gap-1.5 pt-12 text-xs text-muted-foreground">
        <PawPrint className="size-3.5" />
        <span>반려인을 위한 작은 사주 한 컵</span>
      </footer>
    </main>
  )
}
