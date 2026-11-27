import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, Section, Cell } from '../components/ui'
import Avatar from '../components/b/Avatar'
import MapPlaceholder from '../components/b/MapPlaceholder'
import { spring } from '../components/b/motion'
import { me, people, places } from '../data/mock'

export default function Meet() {
  const { id } = useParams()
  const person = people.find((p) => p.id === id) ?? people[0]
  const [placeId, setPlaceId] = useState(places[0].id)
  const place = places.find((p) => p.id === placeId) ?? places[0]
  const others = places.filter((p) => p.id !== place.id)

  return (
    <Screen wide>
      <header className="px-4 pt-12 pb-2 text-center md:px-8 md:pt-10 lg:flex lg:items-center lg:gap-5 lg:text-left">
        <div className="flex justify-center">
          <Avatar src={me.photo} name={me.name} size={72} ring />
          <div className="-ml-3"><Avatar src={person.photo} name={person.name} size={72} ring /></div>
        </div>
        <div>
          <h1 className="mt-3 text-[28px] font-bold leading-tight tracking-tight lg:mt-0">You're meeting {person.name}</h1>
          <p className="text-[15px] text-label-2">{person.major}, free until {person.freeUntil}</p>
        </div>
      </header>

      <div className="mt-4 px-4 md:px-8 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-8">
        <MapPlaceholder label={place.name} className="h-52 md:h-72 lg:h-[520px]" />

        <div>
          <Section flush header="Suggested place">
            <Cell>
              <p className="font-semibold">{place.name}</p>
              <p className="text-[15px] text-label-2">{place.type} · {place.walk}</p>
            </Cell>
            <Cell>
              <div className="flex items-center justify-between">
                <span className="text-label-2">Time</span>
                <span className="font-medium">Today 12:10</span>
              </div>
            </Cell>
          </Section>

          <Section flush header="Other options">
            {others.map((p) => (
              <Cell key={p.id} onClick={() => setPlaceId(p.id)}>
                <p>{p.name}</p>
                <p className="text-[15px] text-label-2">{p.type} · {p.walk}</p>
              </Cell>
            ))}
          </Section>

          <div className="mt-6 flex gap-3">
            <motion.div whileTap={{ scale: 0.97 }} transition={spring} className="flex-1">
              <Link to={`/chat/${person.id}`} className="flex h-[50px] items-center justify-center rounded-[14px] bg-tint text-[17px] font-semibold text-white transition hover:brightness-110">
                Message
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }} transition={spring} className="flex-1">
              <a
                href={`https://maps.apple.com/?q=${place.lat},${place.lng}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-[50px] items-center justify-center rounded-[14px] bg-tint/15 text-[17px] font-semibold text-tint transition hover:bg-tint/25"
              >
                Open in Maps
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </Screen>
  )
}
