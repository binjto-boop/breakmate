import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Screen, LargeTitle } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { Stagger, StaggerItem, spring } from '../components/b/motion'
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
    <Screen wide>
      <LargeTitle title="Matches" subtitle={activity ? `${activity.emoji} ${activity.label}` : undefined} />
      <p className="px-4 text-[15px] text-label-2 md:px-8">People free at the same time as you, best match first.</p>
      <Stagger className="mt-4 grid gap-3 px-4 md:grid-cols-2 md:gap-4 md:px-8 xl:grid-cols-3">
        {ranked.map(({ p, shared }) => {
          const done = sent.has(p.id)
          return (
            <StaggerItem key={p.id} className="h-full">
              <motion.div
                role="link"
                tabIndex={0}
                onClick={() => nav(`/meet/${p.id}`)}
                onKeyDown={(e) => e.key === 'Enter' && nav(`/meet/${p.id}`)}
                whileTap={{ scale: 0.98 }}
                whileHover={{ y: -2 }}
                transition={spring}
                className="flex h-full flex-col rounded-card bg-card p-4 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <Avatar src={p.photo} name={p.name} size={64} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[20px] font-semibold">{p.name}, {p.age}</p>
                    <p className="truncate text-[15px] text-label-2">{p.major}</p>
                    <p className="text-[15px] text-green">Free until {p.freeUntil}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
                  {shared.map((i) => (
                    <span key={i} className="rounded-full bg-tint/15 px-3 py-1 text-[13px] font-medium text-tint">{i}</span>
                  ))}
                  {p.interests.filter((i) => !shared.includes(i)).map((i) => (
                    <span key={i} className="rounded-full bg-fill px-3 py-1 text-[13px] text-label-2">{i}</span>
                  ))}
                </div>
                <button
                  disabled={done}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSent(new Set(sent).add(p.id))
                  }}
                  className={`relative mt-3 flex h-11 w-full items-center justify-center overflow-hidden rounded-[12px] text-[16px] font-semibold transition-colors duration-300 active:scale-[0.98] ${
                    done ? 'bg-green/15 text-green' : 'bg-tint text-white hover:brightness-110'
                  }`}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={done ? 'sent' : 'hi'}
                      className="flex items-center gap-1.5"
                      initial={{ opacity: 0, scale: 0.8, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -8 }}
                      transition={spring}
                    >
                      {done && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, delay: 0.1 }} />
                        </svg>
                      )}
                      {done ? 'Sent' : 'Say hi'}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </motion.div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Screen>
  )
}
