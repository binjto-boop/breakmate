import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Group, Row } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'
import { me } from '../data/mock'

const SOCIALS: { key: 'instagram' | 'x' | 'linkedin'; label: string; path: string }[] = [
  { key: 'instagram', label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm4.8-1.3h.01' },
  { key: 'x', label: 'X', path: 'M4 4l16 16M20 4L4 20' },
  { key: 'linkedin', label: 'LinkedIn', path: 'M6 9v10M6 5.5v.01M11 19v-6a3 3 0 0 1 6 0v6M11 9v10' },
]

export default function Profile() {
  const nav = useNavigate()
  const spring = useSpring(300, 30)
  const socials = SOCIALS.filter((s) => me.socials[s.key])

  return (
    <div className="mx-auto min-h-full max-w-md bg-bg px-4 pb-28 md:max-w-xl md:pb-10" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <header className="flex h-14 items-center justify-between pt-4 md:pt-8">
        <button
          onClick={() => nav(-1)}
          aria-label="Back"
          className={`-ml-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-tint transition hover:bg-fill/50 active:opacity-50 md:hidden ${focusRing}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button onClick={() => nav('/setup')} className={`ml-auto cursor-pointer rounded-md px-1 text-[17px] text-tint transition hover:opacity-70 active:opacity-50 ${focusRing}`}>
          Edit
        </button>
      </header>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="mt-4 flex flex-col items-center text-center">
        <img src={me.photo} alt="" className="h-32 w-32 rounded-full bg-fill object-cover" />
        <h1 className="mt-4 text-[28px] font-bold tracking-tight">{me.name}</h1>
        <p className="mt-0.5 text-[17px] text-label-2">{me.major}, {me.uni}</p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {me.interests.map((t) => (
            <span key={t} className="rounded-full bg-fill px-3.5 py-1.5 text-[15px]">{t}</span>
          ))}
        </div>

        {socials.length > 0 && (
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <button
                key={s.key}
                aria-label={`${s.label} @${me.socials[s.key]}`}
                className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-fill text-tint transition hover:bg-fill/70 active:scale-95 ${focusRing}`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.path} /></svg>
              </button>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.08 }} className="mt-8">
        <Group>
          <Row label="Free periods" onClick={() => nav('/timetable')} />
        </Group>
      </motion.div>
    </div>
  )
}
