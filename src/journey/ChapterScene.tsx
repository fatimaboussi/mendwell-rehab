import { useEffect, useRef, useState } from 'react'
import { chapters } from '../content/journey'
import { ChapterText, Stage } from './Stage'

/** Style C: each chapter is a block of text; the sticky stage switches to the chapter in view.
 *  Full motion crossfades; Reduced fades only; Off switches instantly (still frames). */
export function ChapterScene() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
    }, { rootMargin: '-45% 0px -45% 0px' })
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr]">
      <ol className="order-2 md:order-1">
        {chapters.map((c, i) => (
          <li key={c.id} ref={(el) => { refs.current[i] = el }} data-i={i} className="flex min-h-[80vh] flex-col justify-center py-12 first:pt-4">
            <div className="mb-8 h-[52vh] md:hidden"><Stage index={i} morph={0} /></div>
            <ChapterText index={i} />
          </li>
        ))}
      </ol>
      <div className="order-1 hidden md:order-2 md:block">
        <div className="sticky top-24 h-[60vh] md:h-[72vh]">
          <div key={active} className="swap h-full"><Stage index={active} morph={0} /></div>
        </div>
      </div>
    </div>
  )
}
