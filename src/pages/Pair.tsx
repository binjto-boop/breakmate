import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen, LargeTitle, Button } from '../components/ui'
import { ACTIVITIES, type Activity } from '../data/mock'

export default function Pair() {
  const nav = useNavigate()
  const [picked, setPicked] = useState<Activity | null>(null)
  return (
    <Screen>
      <LargeTitle title="Pair" subtitle="Free until 13:00" />
      <h2 className="px-4 pt-2 text-[22px] font-semibold">What do you want to do?</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 px-4">
        {ACTIVITIES.map((a) => {
          const on = picked === a.id
          return (
            <button
              key={a.id}
              onClick={() => setPicked(a.id)}
              aria-pressed={on}
              className={`flex aspect-[4/3] flex-col items-start justify-between rounded-card p-4 text-left transition active:scale-[0.98] ${
                on ? 'bg-tint text-white' : 'bg-card text-label'
              }`}
            >
              <span className="text-[40px] leading-none">{a.emoji}</span>
              <span className="text-[17px] font-semibold">{a.label}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-6 px-4">
        <Button disabled={!picked} onClick={() => nav(`/matches?activity=${picked}`)}>Find people</Button>
      </div>
    </Screen>
  )
}
