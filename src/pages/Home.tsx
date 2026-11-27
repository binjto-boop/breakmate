import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Card, Button } from '../components/ui'
import Avatar from '../components/b/Avatar'
import CountUp from '../components/b/CountUp'
import { spring } from '../components/b/motion'
import { people, places } from '../data/mock'
import { DAYS, useDb, type Day } from '../data/db'

/** Today's weekday, or Monday on weekends so the demo still has something to show. */
function today(): Day {
  const d = new Date().getDay()
  return d >= 1 && d <= 5 ? DAYS[d - 1] : 'Mon'
}

export default function Home() {
  const nav = useNavigate()
  const me = useDb((s) => s.profile)
  const slots = useDb((s) => s.freeSlots)
  const meetups = useDb((s) => s.meetups)
  const day = today()
  const mine = slots[day]
  const overlap = people.filter((p) => p.free[day].some((h) => mine.includes(h)))
  const meetup = meetups[meetups.length - 1]
  const next = meetup ? people.find((p) => p.id === meetup.personId) : undefined
  const nextPlace = meetup ? (places.find((p) => p.id === meetup.placeId) ?? places[0]) : undefined
  const hasAny = DAYS.some((d) => slots[d].length > 0)
  const nextFree = mine.find((h) => h >= new Date().getHours()) ?? mine[0] ?? null
  return (
    <Screen>
      <LargeTitle
        title={me.name ? `Hi, ${me.name}` : 'Hi'}
        subtitle={nextFree !== null ? `Next free period ${nextFree}:00` : undefined}
        right={
          <Link to="/profile" aria-label="Profile" className="rounded-full transition active:scale-95 lg:hidden">
            <Avatar src={me.photo ?? ''} name={me.name} size={44} />
          </Link>
        }
      />

      <Card>
        {mine.length ? (
          <>
            <p className="text-[34px] font-bold leading-[41px] tracking-tight"><CountUp to={overlap.length} /></p>
            <p className="text-[17px] text-label-2">people free with you</p>
            <div className="mt-4 flex items-center">
              {overlap.slice(0, 3).map((p, i) => (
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
          </>
        ) : (
          <Link to="/timetable" className="flex items-center gap-3">
            <span className="min-w-0 flex-1 text-[17px] font-semibold">{hasAny ? 'No free periods today' : 'Add your free periods'}</span>
            <span className="text-label-3">›</span>
          </Link>
        )}
        <Button className="mt-4" onClick={() => nav('/pair')}>Pair</Button>
      </Card>

      {next && nextPlace && meetup && (
        <Card interactive onClick={() => nav(`/meet/${next.id}`)} className="mt-6 flex items-center gap-3">
          <Avatar src={next.photo} name={next.name} size={44} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold">{next.name}</p>
            <p className="text-[15px] text-label-2">{meetup.time}, {nextPlace.name}</p>
          </div>
          <span className="text-label-3">›</span>
        </Card>
      )}
    </Screen>
  )
}
