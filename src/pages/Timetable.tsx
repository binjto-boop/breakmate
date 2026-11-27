import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { Screen, LargeTitle } from '../components/ui'
import { Btn } from '../components/a/kit'
import { useSpring } from '../components/a/style'
import { freeSlots } from '../data/mock'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const HOURS = Array.from({ length: 10 }, (_, i) => 8 + i) // 8..17, each row is one hour

export default function Timetable() {
  const nav = useNavigate()
  const spring = useSpring(600, 30)
  const [free, setFree] = useState<Set<string>>(
    () => new Set(Object.entries(freeSlots).flatMap(([d, hs]) => hs.map((h) => `${d}-${h}`))),
  )
  const paint = useRef<boolean | null>(null) // true = painting free, false = painting busy
  const last = useRef<string | null>(null)

  // Animated counter.
  const count = useMotionValue(free.size)
  const shown = useTransform(count, (v) => Math.round(v))
  useEffect(() => {
    const c = animate(count, free.size, spring)
    return () => c.stop()
  }, [free.size, count, spring])

  function apply(key: string, value: boolean) {
    setFree((s) => {
      if (s.has(key) === value) return s
      const n = new Set(s)
      if (value) n.add(key)
      else n.delete(key)
      return n
    })
  }

  function keyAt(e: React.PointerEvent) {
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null
    return el?.closest<HTMLElement>('[data-cell]')?.dataset.cell ?? null
  }

  function down(e: React.PointerEvent) {
    const key = keyAt(e)
    if (!key) return
    paint.current = !free.has(key)
    last.current = key
    apply(key, paint.current)
  }

  function move(e: React.PointerEvent) {
    if (paint.current === null) return
    const key = keyAt(e)
    if (key && key !== last.current) {
      last.current = key
      apply(key, paint.current)
    }
  }

  function up() {
    paint.current = null
    last.current = null
  }

  return (
    <Screen>
      <LargeTitle title="Free periods" />
      <div className="px-4 lg:mx-auto lg:max-w-3xl lg:px-8">
        <p className="text-[15px] text-label-2 lg:text-[17px]">Tap or drag over the hours when you have no class.</p>

        <div className="mt-4 rounded-card bg-card p-3 lg:p-6">
          <div
            className="grid touch-none select-none grid-cols-[2.5rem_repeat(5,1fr)] gap-1 lg:grid-cols-[3.5rem_repeat(5,1fr)] lg:gap-1.5"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={up}
          >
            <div />
            {DAYS.map((d) => (
              <div key={d} className="pb-1 text-center text-[13px] font-semibold text-label-2 lg:pb-2 lg:text-[15px]">{d}</div>
            ))}
            {HOURS.map((h) => (
              <Row key={h} hour={h} free={free} onKey={(k) => apply(k, !free.has(k))} spring={spring} />
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 px-1 text-[13px] text-label-2 lg:text-[15px]">
          <span className="h-3 w-3 rounded bg-tint" /> Free
          <span className="ml-3 h-3 w-3 rounded bg-fill" /> Busy
          <span className="ml-auto">
            <motion.span className="tabular-nums font-semibold text-label">{shown}</motion.span> hours free this week
          </span>
        </div>

        <div className="mt-6 lg:ml-auto lg:w-60">
          <Btn onClick={() => nav('/')}>Done</Btn>
        </div>
      </div>
    </Screen>
  )
}

function Row({ hour, free, onKey, spring }: { hour: number; free: Set<string>; onKey: (k: string) => void; spring: object }) {
  return (
    <>
      <div className="flex h-11 items-center justify-end pr-1.5 text-[12px] tabular-nums text-label-2 lg:h-14 lg:pr-2 lg:text-[14px]">{hour}:00</div>
      {DAYS.map((d) => {
        const key = `${d}-${hour}`
        const on = free.has(key)
        return (
          <motion.button
            key={key}
            data-cell={key}
            // Pointer painting handles mouse and touch; this covers keyboard use (detail is 0 for Enter/Space).
            onClick={(e) => e.detail === 0 && onKey(key)}
            aria-pressed={on}
            aria-label={`${d} ${hour}:00`}
            animate={{ scale: on ? 1 : 0.94 }}
            transition={spring}
            className={`h-11 cursor-pointer rounded-lg outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-tint focus-visible:ring-offset-1 lg:h-14 lg:rounded-xl ${on ? 'bg-tint' : 'bg-fill hover:bg-fill/60'}`}
          />
        )
      })}
    </>
  )
}
