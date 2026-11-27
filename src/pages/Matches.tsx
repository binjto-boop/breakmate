import { useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Screen, LargeTitle, Card, Pill, buttonClass } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { Stagger, StaggerItem, spring } from '../components/b/motion'
import { sendMessage } from '../components/b/chatStore'
import { ACTIVITIES, people } from '../data/mock'
import { markHiSent, useDb } from '../data/db'

export default function Matches() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const activity = ACTIVITIES.find((a) => a.id === params.get('activity'))
  const sent = useDb((s) => s.sentHi)
  const myInterests = useDb((s) => s.profile.interests)

  const ranked = people
    .map((p) => ({ p, shared: p.interests.filter((i) => myInterests.includes(i)).slice(0, 2) }))
    .sort((a, b) => b.shared.length - a.shared.length)

  return (
    <Screen>
      <LargeTitle title="Matches" back right={activity && <Pill>{activity.emoji} {activity.label}</Pill>} />
      <Stagger className="grid gap-4">
        {ranked.map(({ p, shared }) => {
          const done = sent.includes(p.id)
          return (
            <StaggerItem key={p.id}>
              <Card interactive onClick={() => nav(`/meet/${p.id}`)}>
                <div className="flex items-center gap-3">
                  <Avatar src={p.photo} name={p.name} size={44} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[17px] font-semibold">{p.name}</p>
                    <p className="truncate text-[15px] text-label-2">{p.major}</p>
                  </div>
                  <span className="text-[13px] text-label-2">until {p.freeUntil}</span>
                </div>
                {shared.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {shared.map((i) => <Pill key={i} tint>{i}</Pill>)}
                  </div>
                )}
                <button
                  disabled={done}
                  onClick={(e) => {
                    e.stopPropagation()
                    markHiSent(p.id)
                    sendMessage(p.id, 'Hi 👋', activity?.id)
                  }}
                  className={`relative mt-4 overflow-hidden transition-colors duration-300 ${buttonClass('tinted')} ${done ? '!bg-green/15 !text-green' : ''}`}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={done ? 'sent' : 'hi'}
                      className="flex items-center gap-2"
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
              </Card>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Screen>
  )
}
