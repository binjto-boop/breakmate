import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Screen, Button } from '../components/ui'

const iconProps = { width: 64, height: 64, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const slides: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: (
      <svg {...iconProps}>
        <path d="M17 18a5 5 0 0 0-10 0" />
        <circle cx="12" cy="9" r="3" />
        <path d="M21 17a4 4 0 0 0-3-3.8M3 17a4 4 0 0 1 3-3.8" />
      </svg>
    ),
    title: 'Never wait alone',
    text: 'Breakmate finds another student who is free at the same time as you, so your break is better together.',
  },
  {
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Matched by free period',
    text: 'Add your timetable once. When you are free, we show who else is free, then you pick an activity and say hi.',
  },
  {
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
    title: 'Meet nearby',
    text: 'Allow your location so we can suggest a spot on campus close to both of you. We only use it while you use the app.',
  },
]

export default function Onboarding() {
  const nav = useNavigate()
  const scroller = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const last = index === slides.length - 1

  function onScroll() {
    const el = scroller.current
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  function next() {
    const el = scroller.current
    if (last) {
      nav('/login')
    } else if (el) {
      el.scrollTo({ left: (index + 1) * el.clientWidth, behavior: 'smooth' })
    }
  }

  return (
    <Screen tabBar={false}>
      <div className="flex min-h-dvh flex-col pb-8">
        <div className="flex h-14 items-center justify-end px-4">
          {!last && (
            <button onClick={() => nav('/login')} className="text-[17px] text-tint active:opacity-60">
              Skip
            </button>
          )}
        </div>
        <div
          ref={scroller}
          onScroll={onScroll}
          className="flex flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s) => (
            <div key={s.title} className="flex w-full shrink-0 snap-center flex-col items-center justify-center px-8 text-center">
              <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-[32px] bg-tint/15 text-tint">{s.icon}</div>
              <h1 className="text-[28px] font-bold leading-tight tracking-tight">{s.title}</h1>
              <p className="mt-3 text-[17px] leading-snug text-label-2">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mb-6 flex justify-center gap-2" aria-hidden>
          {slides.map((s, i) => (
            <span key={s.title} className={`h-2 w-2 rounded-full transition ${i === index ? 'bg-tint' : 'bg-fill'}`} />
          ))}
        </div>
        <div className="px-4">
          <Button onClick={next}>{last ? 'Allow location' : 'Continue'}</Button>
          {last && (
            <button onClick={() => nav('/login')} className="mt-3 h-11 w-full text-[17px] text-tint active:opacity-60">
              Not now
            </button>
          )}
        </div>
      </div>
    </Screen>
  )
}
