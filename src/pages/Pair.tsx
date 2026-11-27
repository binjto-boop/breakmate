import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Button } from '../components/ui'
import { Stagger, StaggerItem, spring } from '../components/b/motion'
import { ACTIVITIES, type Activity } from '../data/mock'

export default function Pair() {
  const nav = useNavigate()
  const [picked, setPicked] = useState<Activity | null>(null)
  return (
    <Screen wide>
      <LargeTitle title="Pair" subtitle="Free until 13:00" />
      <div className="px-4 md:px-8">
        <h2 className="pt-2 text-[22px] font-semibold">What do you want to do?</h2>
        <Stagger className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {ACTIVITIES.map((a) => {
            const on = picked === a.id
            return (
              <StaggerItem key={a.id}>
                <motion.button
                  onClick={() => setPicked(a.id)}
                  aria-pressed={on}
                  animate={{ scale: on ? 1.03 : 1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={spring}
                  className={`flex aspect-[4/3] w-full flex-col items-start justify-between rounded-card p-4 text-left transition-colors md:p-5 ${
                    on ? 'bg-tint text-white' : 'bg-card text-label hover:bg-fill/40'
                  }`}
                >
                  <span className="text-[40px] leading-none">{a.emoji}</span>
                  <span className="text-[17px] font-semibold">{a.label}</span>
                </motion.button>
              </StaggerItem>
            )
          })}
        </Stagger>
        <div className="mt-6 md:max-w-sm">
          <Button disabled={!picked} onClick={() => nav(`/matches?activity=${picked}`)}>Find people</Button>
        </div>
      </div>
    </Screen>
  )
}
