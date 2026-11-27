import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, Button } from '../components/ui'
import Avatar from '../components/b/Avatar'
import CountUp from '../components/b/CountUp'
import { spring } from '../components/b/motion'
import { me, people, places } from '../data/mock'

const FREE_COUNT = 12

export default function Home() {
  const nav = useNavigate()
  const next = { p: people[0], when: '12:10', place: places[0] }
  return (
    <Screen>
      <div className="mx-auto max-w-md md:max-w-xl">
        <header className="flex items-start justify-between px-4 pt-12 md:px-0 md:pt-14">
          <div>
            <h1 className="text-[34px] font-bold leading-tight tracking-tight">Hi, {me.name}</h1>
            <p className="text-[17px] text-label-2">Free until {me.freeUntil}</p>
          </div>
          <Link to="/profile" aria-label="Profile" className="rounded-full transition active:scale-95 lg:hidden">
            <Avatar src={me.photo} name={me.name} size={40} />
          </Link>
        </header>

        <div className="mx-4 mt-8 rounded-card bg-card p-6 md:mx-0">
          <p className="text-[56px] font-bold leading-none tracking-tight"><CountUp to={FREE_COUNT} /></p>
          <p className="mt-1 text-[17px] text-label-2">people free with you</p>
          <div className="mt-5 flex items-center">
            {people.slice(0, 3).map((p, i) => (
              <motion.div
                key={p.id}
                className={i ? '-ml-2.5' : ''}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...spring, delay: 0.2 + i * 0.06 }}
              >
                <Avatar src={p.photo} name={p.name} size={40} ring />
              </motion.div>
            ))}
          </div>
          <Button className="mt-6" onClick={() => nav('/pair')}>Pair</Button>
        </div>

        {next && (
          <button
            onClick={() => nav(`/meet/${next.p.id}`)}
            className="mx-4 mt-4 flex w-[calc(100%-2rem)] items-center gap-3 rounded-card bg-card p-3 text-left transition hover:bg-fill/50 active:scale-[0.98] md:mx-0 md:w-full"
          >
            <Avatar src={next.p.photo} name={next.p.name} size={40} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[17px] font-medium">{next.p.name}</span>
              <span className="block text-[15px] text-label-2">{next.when}, {next.place.name}</span>
            </span>
            <span className="text-label-3">›</span>
          </button>
        )}
      </div>
    </Screen>
  )
}
