import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Screen, Section, Cell } from '../components/ui'
import Avatar from '../components/b/Avatar'
import MapPlaceholder from '../components/b/MapPlaceholder'
import { me, people, places } from '../data/mock'

export default function Meet() {
  const { id } = useParams()
  const person = people.find((p) => p.id === id) ?? people[0]
  const [placeId, setPlaceId] = useState(places[0].id)
  const place = places.find((p) => p.id === placeId) ?? places[0]
  const others = places.filter((p) => p.id !== place.id)

  return (
    <Screen>
      <header className="px-4 pt-12 pb-2 text-center">
        <div className="flex justify-center">
          <Avatar src={me.photo} name={me.name} size={72} ring />
          <div className="-ml-3"><Avatar src={person.photo} name={person.name} size={72} ring /></div>
        </div>
        <h1 className="mt-3 text-[28px] font-bold tracking-tight">You're meeting {person.name}</h1>
        <p className="text-[15px] text-label-2">{person.major}, free until {person.freeUntil}</p>
      </header>

      <div className="mx-4 mt-4">
        <MapPlaceholder label={place.name} />
      </div>

      <Section header="Suggested place">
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

      <Section header="Other options">
        {others.map((p) => (
          <Cell key={p.id} onClick={() => setPlaceId(p.id)}>
            <p>{p.name}</p>
            <p className="text-[15px] text-label-2">{p.type} · {p.walk}</p>
          </Cell>
        ))}
      </Section>

      <div className="mx-4 mt-6 flex gap-3">
        <Link to={`/chat/${person.id}`} className="flex h-[50px] flex-1 items-center justify-center rounded-[14px] bg-tint text-[17px] font-semibold text-white transition active:scale-[0.98]">
          Message
        </Link>
        <a
          href={`https://maps.apple.com/?q=${place.lat},${place.lng}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-[50px] flex-1 items-center justify-center rounded-[14px] bg-tint/15 text-[17px] font-semibold text-tint transition active:scale-[0.98]"
        >
          Open in Maps
        </a>
      </div>
    </Screen>
  )
}
