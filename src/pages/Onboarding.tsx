import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import { Btn } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'

const iconProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'h-16 w-16 lg:h-24 lg:w-24' } as const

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
  const spring = useSpring(300, 32)
  const viewport = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState(0)
  const last = index === slides.length - 1

  const go = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(slides.length - 1, i))
      setIndex(n)
      const w = viewport.current?.clientWidth ?? 0
      animate(x, -n * w, spring)
    },
    [x, spring],
  )

  // Keep the track aligned when the window is resized.
  useEffect(() => {
    const el = viewport.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setWidth(el.clientWidth)
      x.set(-index * el.clientWidth)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [index, x])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index])

  function next() {
    if (last) nav('/login')
    else go(index + 1)
  }

  return (
    <div className="min-h-dvh bg-bg lg:flex lg:items-center lg:justify-center lg:p-10" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col pb-8 lg:min-h-0 lg:max-w-4xl lg:rounded-[24px] lg:bg-card lg:p-12 lg:pb-10 lg:shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="flex h-14 items-center justify-end px-4 lg:absolute lg:right-6 lg:top-6 lg:h-auto lg:p-0">
          {!last && (
            <button onClick={() => nav('/login')} className={`cursor-pointer rounded-md px-1 text-[17px] text-tint transition hover:opacity-70 active:opacity-50 ${focusRing}`}>
              Skip
            </button>
          )}
        </div>

        <div ref={viewport} className="flex-1 overflow-hidden lg:flex-none">
          <motion.div
            className="flex h-full cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ x }}
            drag="x"
            dragElastic={0.2}
            dragMomentum={false}
            dragConstraints={{ left: -(slides.length - 1) * width, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50 || info.velocity.x < -400) go(index + 1)
              else if (info.offset.x > 50 || info.velocity.x > 400) go(index - 1)
              else go(index)
            }}
          >
            {slides.map((s, i) => (
              <div
                key={s.title}
                className="flex w-full shrink-0 select-none flex-col items-center justify-center gap-8 px-8 text-center lg:flex-row lg:gap-16 lg:px-4 lg:text-left"
                aria-hidden={i !== index}
              >
                <motion.div
                  animate={{ scale: i === index ? 1 : 0.8, opacity: i === index ? 1 : 0.3 }}
                  transition={spring}
                  className="flex h-32 w-32 shrink-0 items-center justify-center rounded-[32px] bg-tint/15 text-tint lg:h-72 lg:w-72 lg:rounded-[48px]"
                >
                  {s.icon}
                </motion.div>
                <div className="lg:min-h-48 lg:flex-1">
                  <h1 className="text-[28px] font-bold leading-tight tracking-tight lg:text-[40px]">{s.title}</h1>
                  <p className="mt-3 text-[17px] leading-snug text-label-2 lg:text-[19px]">{s.text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-6 flex justify-center gap-2 lg:mt-8">
          {slides.map((s, i) => (
            <button
              key={s.title}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`flex h-6 cursor-pointer items-center rounded-full px-0.5 ${focusRing}`}
            >
              <motion.span
                animate={{ width: i === index ? 24 : 8 }}
                transition={spring}
                className={`block h-2 rounded-full transition-colors duration-200 ${i === index ? 'bg-tint' : 'bg-fill'}`}
              />
            </button>
          ))}
        </div>

        <div className="mt-6 px-4 lg:mx-auto lg:w-72 lg:px-0">
          <Btn onClick={next}>{last ? 'Allow location' : 'Continue'}</Btn>
          {last && (
            <Btn variant="plain" className="mt-2 h-11" onClick={() => nav('/login')}>
              Not now
            </Btn>
          )}
        </div>
      </div>
    </div>
  )
}
