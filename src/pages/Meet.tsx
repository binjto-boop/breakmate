import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Screen, LargeTitle, Card, TextButton, buttonClass, textButtonClass, rowClass, rowInteractive } from '../components/ui'
import Avatar from '../components/b/Avatar'
import MapPlaceholder from '../components/b/MapPlaceholder'
import { spring } from '../components/b/motion'
import { people, places } from '../data/mock'
import { addMeetup, selectPlace, useDb } from '../data/db'

export default function Meet() {
  const { id } = useParams()
  const person = people.find((p) => p.id === id) ?? people[0]
  const placeId = useDb((s) => s.selectedPlace[person.id]) ?? places[0].id
  const [open, setOpen] = useState(false)
  const place = places.find((p) => p.id === placeId) ?? places[0]
  const others = places.filter((p) => p.id !== place.id)

  return (
    <Screen>
      <LargeTitle
        back
        title={person.name}
        subtitle={`${place.name}, 12:10`}
        leading={<Avatar src={person.photo} name={person.name} size={44} />}
      />
      <MapPlaceholder className="h-52 md:h-72" />

      <Card padded={false} className="mt-4">
        <div className="flex items-center gap-3 p-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold">{place.name}</p>
            <p className="text-[15px] text-label-2">{place.walk}</p>
          </div>
          <TextButton onClick={() => setOpen(!open)} className="!min-h-0">{open ? 'Done' : 'Change'}</TextButton>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
              {others.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    selectPlace(person.id, p.id)
                    setOpen(false)
                  }}
                  className={`${rowClass} ${rowInteractive} before:absolute before:inset-x-4 before:top-0 before:h-px before:bg-separator`}
                >
                  <span className="flex flex-col">
                    <span className="text-[17px]">{p.name}</span>
                    <span className="text-[15px] text-label-2">{p.walk}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <div className="mt-6">
        <motion.div whileTap={{ scale: 0.98 }} transition={spring}>
          <Link to={`/chat/${person.id}`} onClick={() => addMeetup({ personId: person.id, placeId: place.id, time: '12:10' })} className={buttonClass()}>Message</Link>
        </motion.div>
        <a
          href={`https://maps.apple.com/?q=${place.lat},${place.lng}`}
          target="_blank"
          rel="noreferrer"
          className={`${textButtonClass} mt-2 flex w-full justify-center`}
        >
          Open in Maps
        </a>
      </div>
    </Screen>
  )
}
