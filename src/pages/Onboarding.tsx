import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import { Button } from '../components/ui'
import { FlowShell } from '../components/a/FlowShell'
import { useSpring } from '../components/a/style'

const iconProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'h-14 w-14' } as const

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
    text: 'Meet someone who is free like you.',
  },
  {
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Matched by free time',
    text: 'Add your free periods once.',
  },
  {
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
    title: 'Meet nearby',
    text: 'We pick a spot close to you both.',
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
      animate(x, -n * (viewport.current?.clientWidth ?? 0), spring)
    },
    [x, spring],
  )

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

  function allowLocation() {
    try {
      navigator.geolocation?.getCurrentPosition(() => {}, () => {})
    } catch {
      // ignore: we just move on
    }
    nav('/login')
  }

  return (
    <FlowShell
      step={index}
      onSelect={go}
      footer={
        last ? (
          <>
            <Button onClick={allowLocation}>Allow location</Button>
            <Button variant="plain" onClick={() => nav('/login')}>Not now</Button>
          </>
        ) : (
          <Button onClick={() => go(index + 1)}>Continue</Button>
        )
      }
    >
      <div ref={viewport} className="overflow-hidden">
        <motion.div
          className="flex cursor-grab touch-pan-y active:cursor-grabbing"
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
            <div key={s.title} className="flex w-full shrink-0 select-none flex-col items-center px-8 text-center" aria-hidden={i !== index}>
              <motion.div
                animate={{ scale: i === index ? 1 : 0.85, opacity: i === index ? 1 : 0.3 }}
                transition={spring}
                className="flex h-28 w-28 items-center justify-center rounded-[28px] bg-tint/15 text-tint"
              >
                {s.icon}
              </motion.div>
              <h1 className="mt-8 text-[34px] font-bold leading-tight tracking-tight">{s.title}</h1>
              <p className="mt-2 text-[17px] text-label-2">{s.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </FlowShell>
  )
}
