import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Screen } from '../components/ui'
import Avatar from '../components/b/Avatar'
import MapPlaceholder from '../components/b/MapPlaceholder'
import { spring } from '../components/b/motion'
import { people, places } from '../data/mock'

export default function Meet() {
  const { id } = useParams()
  const person = people.find((p) => p.id === id) ?? people[0]
  const [placeId, setPlaceId] = useState(places[0].id)
  const [open, setOpen] = useState(false)
  const place = places.find((p) => p.id === placeId) ?? places[0]
  const others = places.filter((p) => p.id !== place.id)

  return (
    <Screen wide>
      <div className="mx-auto max-w-md md:max-w-xl">
        <header className="flex items-center gap-3 px-4 pt-12 pb-4 md:px-0 md:pt-14">
          <Avatar src={person.photo} name={person.name} size={56} />
          <div className="min-w-0">
            <h1 className="truncate text-[28px] font-bold leading-tight tracking-tight">{person.name}</h1>
            <p className="text-[15px] text-label-2">{place.name}, 12:10</p>
          </div>
        </header>

        <div className="px-4 md:px-0">
          <MapPlaceholder className="h-52 md:h-72" />

          <div className="mt-4 overflow-hidden rounded-card bg-card">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[17px] font-semibold">{place.name}</p>
                <p className="text-[15px] text-label-2">{place.walk}</p>
              </div>
              <button onClick={() => setOpen(!open)} className="text-[17px] text-tint hover:opacity-70">
                {open ? 'Done' : 'Change'}
              </button>
            </div>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={spring}
                  className="overflow-hidden"
                >
                  {others.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setPlaceId(p.id)
                        setOpen(false)
                      }}
                      className="block w-full border-t border-separator px-4 py-3 text-left transition-colors hover:bg-fill/50 active:bg-fill"
                    >
                      <p className="text-[17px]">{p.name}</p>
                      <p className="text-[15px] text-label-2">{p.walk}</p>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div whileTap={{ scale: 0.98 }} transition={spring} className="mt-6">
            <Link to={`/chat/${person.id}`} className="flex h-[50px] items-center justify-center rounded-[14px] bg-tint text-[17px] font-semibold text-white transition hover:brightness-110">
              Message
            </Link>
          </motion.div>
          <a
            href={`https://maps.apple.com/?q=${place.lat},${place.lng}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block text-center text-[17px] text-tint hover:opacity-70"
          >
            Open in Maps
          </a>
        </div>
      </div>
    </Screen>
  )
}
