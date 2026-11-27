import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Screen, LargeTitle, Card, Section, Cell, Pill, TextButton, rowClass, rowInteractive } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { spring } from '../components/b/motion'
import { loadTestAccount, signOut, useDb } from '../data/db'

const SOCIALS: { key: 'instagram' | 'x' | 'linkedin'; label: string; path: string }[] = [
  { key: 'instagram', label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm4.8-1.3h.01' },
  { key: 'x', label: 'X', path: 'M4 4l16 16M20 4L4 20' },
  { key: 'linkedin', label: 'LinkedIn', path: 'M6 9v10M6 5.5v.01M11 19v-6a3 3 0 0 1 6 0v6M11 9v10' },
]

export default function Profile() {
  const nav = useNavigate()
  const profile = useDb((s) => s.profile)
  // Clean account, then the whole onboarding flow. Sign out does the same.
  function runOnboarding() {
    signOut()
    nav('/welcome', { replace: true })
  }
  const detail = [profile.major, profile.uni].filter(Boolean).join(', ')
  const socials = SOCIALS.filter((s) => profile.socials[s.key])

  return (
    <Screen>
      <LargeTitle title="Profile" back action={<TextButton onClick={() => nav('/setup?edit=1')}>Edit</TextButton>} />

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
        <Card className="flex flex-col items-center text-center">
          <Avatar src={profile.photo ?? ''} name={profile.name} size={96} />
          {profile.name && <h2 className="mt-4 text-[22px] font-bold leading-7">{profile.name}</h2>}
          {detail && <p className="text-[15px] text-label-2">{detail}</p>}
          {profile.interests.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {profile.interests.map((t) => <Pill key={t}>{t}</Pill>)}
            </div>
          )}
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
        <Section header="Developer">
          <Cell onClick={runOnboarding}>Run onboarding</Cell>
          <Cell onClick={() => { loadTestAccount(); nav('/', { replace: true }) }}>Reset test account</Cell>
        </Section>
        <Section>
          <button onClick={runOnboarding} className={`${rowClass} ${rowInteractive} justify-center text-red`}>
            Sign out
          </button>
        </Section>
      </motion.div>
    </Screen>
  )
}
