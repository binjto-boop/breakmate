import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Card, Button } from '../components/ui'
import Avatar from '../components/b/Avatar'
import CountUp from '../components/b/CountUp'
import { spring } from '../components/b/motion'
import { people, places } from '../data/mock'
import { loadProfile } from '../data/profile'

const FREE_COUNT = 12

export default function Home() {
  const nav = useNavigate()
  const next = people[0]
  const [me] = useState(loadProfile)
  return (
    <Screen>
      <LargeTitle
        title={me.name ? `Hi, ${me.name}` : 'Hi'}
        subtitle="Free until 13:00"
        right={
          <Link to="/profile" aria-label="Profile" className="rounded-full transition active:scale-95 lg:hidden">
            <Avatar src={me.photo} name={me.name} size={44} />
          </Link>
        }
      />

      <Card>
        <p className="text-[34px] font-bold leading-[41px] tracking-tight"><CountUp to={FREE_COUNT} /></p>
        <p className="text-[17px] text-label-2">people free with you</p>
        <div className="mt-4 flex items-center">
          {people.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.id}
              className={i ? '-ml-2' : ''}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...spring, delay: 0.2 + i * 0.06 }}
            >
              <Avatar src={p.photo} name={p.name} size={32} ring />
            </motion.div>
          ))}
        </div>
        <Button className="mt-4" onClick={() => nav('/pair')}>Pair</Button>
      </Card>

      <Card interactive onClick={() => nav(`/meet/${next.id}`)} className="mt-6 flex items-center gap-3">
        <Avatar src={next.photo} name={next.name} size={44} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-semibold">{next.name}</p>
          <p className="text-[15px] text-label-2">12:10, {places[0].name}</p>
        </div>
        <span className="text-label-3">›</span>
      </Card>
    </Screen>
  )
}
