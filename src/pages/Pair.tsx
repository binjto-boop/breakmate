import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Button, Cta } from '../components/ui'
import { Stagger, StaggerItem, spring } from '../components/b/motion'
import { ACTIVITIES, type Activity } from '../data/mock'

export default function Pair() {
  const nav = useNavigate()
  const [picked, setPicked] = useState<Activity | null>(null)
  return (
    <Screen>
      <LargeTitle title="What do you want to do?" />
      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3">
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
                className={`flex aspect-[4/3] w-full flex-col items-start justify-between rounded-card p-4 text-left transition-colors ${
                  on ? 'bg-tint text-white' : 'bg-card text-label hover:bg-fill/30'
                }`}
              >
                <span className="text-[34px] leading-[41px]">{a.emoji}</span>
                <span className="text-[17px] font-semibold">{a.label}</span>
              </motion.button>
            </StaggerItem>
          )
        })}
      </Stagger>
      <Cta>
        <Button disabled={!picked} onClick={() => nav(`/matches?activity=${picked}`)}>Find people</Button>
      </Cta>
    </Screen>
  )
}
