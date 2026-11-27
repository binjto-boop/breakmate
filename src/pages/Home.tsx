import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Section, Cell, Button } from '../components/ui'
import Avatar from '../components/b/Avatar'
import CountUp from '../components/b/CountUp'
import { Stagger, StaggerItem, spring } from '../components/b/motion'
import { me, people, places } from '../data/mock'

const FREE_COUNT = 12

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function Home() {
  const nav = useNavigate()
  return (
    <Screen wide>
      <LargeTitle title={`Hi, ${me.name}`} subtitle={greeting()} />
      <p className="px-4 text-[17px] text-label-2 md:px-8">
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-green align-middle" />
        Free now until {me.freeUntil}
      </p>

      <Stagger className="px-4 md:px-8 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-8">
        <div>
          <StaggerItem className="mt-6">
            <div className="rounded-card bg-card p-5 md:p-6">
              <p className="text-[22px] font-bold leading-tight">
                <CountUp to={FREE_COUNT} /> people are free with you
              </p>
              <p className="mt-1 text-[15px] text-label-2">Same time, same campus.</p>
              <div className="mt-4 flex items-center">
                {people.map((p, i) => (
                  <motion.div
                    key={p.id}
                    className={i ? '-ml-2.5' : ''}
                    initial={{ opacity: 0, scale: 0.5, x: -12 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ ...spring, delay: 0.25 + i * 0.06 }}
                  >
                    <Avatar src={p.photo} name={p.name} size={40} ring />
                  </motion.div>
                ))}
                <motion.span
                  className="-ml-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-fill text-[13px] font-semibold ring-2 ring-card"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...spring, delay: 0.25 + people.length * 0.06 }}
                >
                  +{FREE_COUNT - people.length}
                </motion.span>
              </div>
              <Button className="mt-5" onClick={() => nav('/pair')}>Pair</Button>
            </div>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 px-4 text-[13px] text-label-2">
              Not free then? <Link to="/timetable" className="text-tint hover:underline">Edit your timetable</Link>
            </p>
          </StaggerItem>
        </div>

        <div>
          <StaggerItem>
            <Section flush header="Upcoming meetups">
              {[{ p: people[0], what: 'Coffee with', when: 'Today 12:10', place: places[0] }, { p: people[1], what: 'Study with', when: 'Tomorrow 11:00', place: places[1] }].map(({ p, what, when, place }) => (
                <Cell key={p.id} onClick={() => nav(`/meet/${p.id}`)}>
                  <div className="flex items-center gap-3">
                    <Avatar src={p.photo} name={p.name} size={40} />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{what} {p.name}</p>
                      <p className="text-[15px] text-label-2">{when}, {place.name}</p>
                    </div>
                  </div>
                </Cell>
              ))}
            </Section>
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <Section flush header="Free now">
              {people.map((p) => (
                <Cell key={p.id} onClick={() => nav(`/meet/${p.id}`)} right={<span className="text-[15px] text-green">until {p.freeUntil}</span>}>
                  <div className="flex items-center gap-3">
                    <Avatar src={p.photo} name={p.name} size={36} />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{p.name}</p>
                      <p className="truncate text-[13px] text-label-2">{p.major}</p>
                    </div>
                  </div>
                </Cell>
              ))}
            </Section>
          </StaggerItem>
        </div>
      </Stagger>
    </Screen>
  )
}
