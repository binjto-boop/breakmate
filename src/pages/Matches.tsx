import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Screen, LargeTitle } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { ACTIVITIES, me, people } from '../data/mock'

export default function Matches() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const activity = ACTIVITIES.find((a) => a.id === params.get('activity'))
  const [sent, setSent] = useState<Set<string>>(new Set())

  const ranked = people
    .map((p) => ({ p, shared: p.interests.filter((i) => me.interests.includes(i)) }))
    .sort((a, b) => b.shared.length - a.shared.length)

  return (
    <Screen>
      <LargeTitle title="Matches" subtitle={activity ? `${activity.emoji} ${activity.label}` : undefined} />
      <p className="px-4 text-[15px] text-label-2">People free at the same time as you, best match first.</p>
      <div className="mt-4 space-y-3 px-4">
        {ranked.map(({ p, shared }) => {
          const done = sent.has(p.id)
          return (
            <div
              key={p.id}
              role="link"
              tabIndex={0}
              onClick={() => nav(`/meet/${p.id}`)}
              onKeyDown={(e) => e.key === 'Enter' && nav(`/meet/${p.id}`)}
              className="rounded-card bg-card p-4 transition active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <Avatar src={p.photo} name={p.name} size={64} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[20px] font-semibold">{p.name}, {p.age}</p>
                  <p className="truncate text-[15px] text-label-2">{p.major}</p>
                  <p className="text-[15px] text-green">Free until {p.freeUntil}</p>
                </div>
              </div>
              {shared.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {shared.map((i) => (
                    <span key={i} className="rounded-full bg-tint/15 px-3 py-1 text-[13px] font-medium text-tint">{i}</span>
                  ))}
                  {p.interests.filter((i) => !shared.includes(i)).map((i) => (
                    <span key={i} className="rounded-full bg-fill px-3 py-1 text-[13px] text-label-2">{i}</span>
                  ))}
                </div>
              )}
              <button
                disabled={done}
                onClick={(e) => {
                  e.stopPropagation()
                  setSent(new Set(sent).add(p.id))
                }}
                className={`mt-3 h-11 w-full rounded-[12px] text-[16px] font-semibold transition active:scale-[0.98] ${
                  done ? 'bg-fill text-label-2' : 'bg-tint text-white'
                }`}
              >
                {done ? 'Sent ✓' : 'Say hi'}
              </button>
            </div>
          )
        })}
      </div>
    </Screen>
  )
}
