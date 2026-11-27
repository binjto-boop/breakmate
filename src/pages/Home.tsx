import { Link, useNavigate } from 'react-router-dom'
import { Screen, LargeTitle, Section, Cell, Button } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { me, people, places } from '../data/mock'

export default function Home() {
  const nav = useNavigate()
  return (
    <Screen>
      <LargeTitle title={`Hi, ${me.name}`} subtitle="Good morning" />
      <p className="px-4 text-[17px] text-label-2">
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-green align-middle" />
        Free now until {me.freeUntil}
      </p>

      <div className="mx-4 mt-6 rounded-card bg-card p-5">
        <p className="text-[22px] font-bold leading-tight">{people.length * 3} people are free with you</p>
        <p className="mt-1 text-[15px] text-label-2">Same time, same campus.</p>
        <div className="mt-4 flex items-center">
          {people.map((p, i) => (
            <div key={p.id} className={i ? '-ml-2.5' : ''}>
              <Avatar src={p.photo} name={p.name} size={40} ring />
            </div>
          ))}
          <span className="-ml-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-fill text-[13px] font-semibold ring-2 ring-card">+8</span>
        </div>
        <Button className="mt-5" onClick={() => nav('/pair')}>Pair</Button>
      </div>

      <Section header="Upcoming meetups">
        <Cell onClick={() => nav('/meet/p1')}>
          <div className="flex items-center gap-3">
            <Avatar src={people[0].photo} name={people[0].name} size={40} />
            <div className="min-w-0">
              <p className="truncate font-medium">Coffee with {people[0].name}</p>
              <p className="text-[15px] text-label-2">Today 12:10, {places[0].name}</p>
            </div>
          </div>
        </Cell>
        <Cell onClick={() => nav('/meet/p2')}>
          <div className="flex items-center gap-3">
            <Avatar src={people[1].photo} name={people[1].name} size={40} />
            <div className="min-w-0">
              <p className="truncate font-medium">Study with {people[1].name}</p>
              <p className="text-[15px] text-label-2">Tomorrow 11:00, {places[1].name}</p>
            </div>
          </div>
        </Cell>
      </Section>
      <p className="mt-4 px-8 text-center text-[13px] text-label-2">
        Not free then? <Link to="/timetable" className="text-tint">Edit your timetable</Link>
      </p>
    </Screen>
  )
}
