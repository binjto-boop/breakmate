import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen, LargeTitle, Button } from '../components/ui'
import { freeSlots } from '../data/mock'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const HOURS = Array.from({ length: 10 }, (_, i) => 8 + i) // 8..17, each row is one hour

export default function Timetable() {
  const nav = useNavigate()
  const [free, setFree] = useState<Set<string>>(
    () => new Set(Object.entries(freeSlots).flatMap(([d, hs]) => hs.map((h) => `${d}-${h}`))),
  )

  function toggle(key: string) {
    setFree((s) => {
      const n = new Set(s)
      if (n.has(key)) n.delete(key)
      else n.add(key)
      return n
    })
  }

  return (
    <Screen tabBar={false}>
      <LargeTitle title="Free periods" />
      <p className="px-4 text-[15px] text-label-2">Tap the hours when you have no class.</p>

      <div className="mx-4 mt-4 rounded-card bg-card p-3">
        <div className="grid grid-cols-[2.25rem_repeat(5,1fr)] gap-1">
          <div />
          {DAYS.map((d) => (
            <div key={d} className="pb-1 text-center text-[13px] font-semibold text-label-2">{d}</div>
          ))}
          {HOURS.map((h) => (
            <Row key={h} hour={h} free={free} toggle={toggle} />
          ))}
        </div>
      </div>

      <div className="mx-4 mt-3 flex items-center gap-2 text-[13px] text-label-2">
        <span className="h-3 w-3 rounded bg-tint" /> Free
        <span className="ml-3 h-3 w-3 rounded bg-fill" /> Busy
        <span className="ml-auto">{free.size} free hours</span>
      </div>

      <div className="mx-4 mt-6">
        <Button onClick={() => nav('/')}>Done</Button>
      </div>
    </Screen>
  )
}

function Row({ hour, free, toggle }: { hour: number; free: Set<string>; toggle: (k: string) => void }) {
  return (
    <>
      <div className="flex h-11 items-center justify-end pr-1 text-[12px] tabular-nums text-label-2">{hour}:00</div>
      {DAYS.map((d) => {
        const key = `${d}-${hour}`
        const on = free.has(key)
        return (
          <button
            key={key}
            onClick={() => toggle(key)}
            aria-pressed={on}
            aria-label={`${d} ${hour}:00`}
            className={`h-11 rounded-lg transition active:scale-[0.96] ${on ? 'bg-tint' : 'bg-fill'}`}
          />
        )
      })}
    </>
  )
}
