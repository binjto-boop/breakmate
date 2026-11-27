import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Button } from '../components/ui'
import { FlowShell } from '../components/a/FlowShell'
import { useSpring } from '../components/a/style'

const items = [
  { image: '/onboarding/meet.png', title: 'Meet someone', text: 'Find a student who is free like you.' },
  { image: '/onboarding/time.png', title: 'Share free time', text: 'Add your free periods once.' },
  { image: '/onboarding/place.png', title: 'Pick a spot', text: 'We suggest a place close to you both.' },
]

export default function Onboarding() {
  const nav = useNavigate()
  const spring = useSpring(300, 32)

  return (
    <FlowShell step={0} footer={<Button onClick={() => nav('/login')}>Get started</Button>}>
      <div className="px-8">
        <h1 className="text-center text-[34px] font-bold leading-tight tracking-tight">Welcome to Breakmate</h1>
        <ul className="mt-10 space-y-6">
          {items.map((it, i) => (
            <motion.li
              key={it.title}
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.08 * i }}
            >
              <img src={it.image} alt="" draggable={false} className="h-14 w-14 shrink-0 select-none object-contain" />
              <div className="min-w-0">
                <p className="text-[17px] font-semibold">{it.title}</p>
                <p className="text-[15px] text-label-2">{it.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </FlowShell>
  )
}
