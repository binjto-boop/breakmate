import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Card, Section, Cell, Pill, TextButton } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { spring } from '../components/b/motion'
import { me } from '../data/mock'

const SOCIALS: { key: 'instagram' | 'x' | 'linkedin'; label: string; path: string }[] = [
  { key: 'instagram', label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm4.8-1.3h.01' },
  { key: 'x', label: 'X', path: 'M4 4l16 16M20 4L4 20' },
  { key: 'linkedin', label: 'LinkedIn', path: 'M6 9v10M6 5.5v.01M11 19v-6a3 3 0 0 1 6 0v6M11 9v10' },
]

type Saved = { name?: string; age?: number; uni?: string; major?: string; interests?: string[]; socials?: Record<string, string | undefined>; photo?: string }

/** Saved profile from localStorage, falling back field by field to the mock user. */
function loadProfile() {
  let s: Saved = {}
  try {
    const raw = localStorage.getItem('bm_profile')
    if (raw) s = JSON.parse(raw) ?? {}
  } catch {
    s = {}
  }
  return {
    name: s.name || me.name,
    uni: s.uni || me.uni,
    major: s.major || me.major,
    photo: s.photo || me.photo,
    interests: Array.isArray(s.interests) && s.interests.length ? s.interests : me.interests,
    socials: { ...me.socials, ...(s.socials ?? {}) } as Record<string, string | undefined>,
  }
}

export default function Profile() {
  const nav = useNavigate()
  const [profile] = useState(loadProfile) // read on mount, so coming back from edit shows new values
  const socials = SOCIALS.filter((s) => profile.socials[s.key])

  return (
    <Screen>
      <LargeTitle title="Profile" back action={<TextButton onClick={() => nav('/setup?edit=1')}>Edit</TextButton>} />

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
        <Card className="flex flex-col items-center text-center">
          <Avatar src={profile.photo} name={profile.name} size={96} />
          <h2 className="mt-4 text-[22px] font-bold leading-7">{profile.name}</h2>
          <p className="text-[15px] text-label-2">{profile.major}, {profile.uni}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {profile.interests.map((t) => <Pill key={t}>{t}</Pill>)}
          </div>
          {socials.length > 0 && (
            <div className="mt-4 flex gap-3">
              {socials.map((s) => (
                <button
                  key={s.key}
                  aria-label={`${s.label} @${profile.socials[s.key]}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-fill text-tint transition hover:bg-fill/70 active:scale-95"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.path} /></svg>
                </button>
              ))}
            </div>
          )}
        </Card>
        <Section>
          <Cell onClick={() => nav('/timetable')}>Free periods</Cell>
        </Section>
      </motion.div>
    </Screen>
  )
}
