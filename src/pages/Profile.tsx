import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { Screen, LargeTitle } from '../components/ui'
import { Group, Row } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'
import { me } from '../data/mock'

const SOCIALS: { key: 'instagram' | 'x' | 'linkedin'; label: string }[] = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'x', label: 'X' },
  { key: 'linkedin', label: 'LinkedIn' },
]

const list = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } }

function Item({ children, className = '', variants }: { children: ReactNode; className?: string; variants: Variants }) {
  return <motion.div variants={variants} className={className}>{children}</motion.div>
}

export default function Profile() {
  const nav = useNavigate()
  const spring = useSpring(300, 30)
  const socials = SOCIALS.filter((s) => me.socials[s.key])

  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: spring } }

  return (
    <Screen>
      <LargeTitle
        title="Profile"
        right={
          <button onClick={() => nav('/setup')} className={`cursor-pointer rounded-md px-1 pb-1.5 text-[17px] text-tint transition hover:opacity-70 active:opacity-50 ${focusRing}`}>
            Edit profile
          </button>
        }
      />

      <motion.div
        variants={list}
        initial="hidden"
        animate="show"
        className="px-4 pb-6 lg:mx-auto lg:grid lg:max-w-4xl lg:grid-cols-[320px_1fr] lg:items-start lg:gap-8 lg:px-8"
      >
        <div className="space-y-6">
          <Item variants={item} className="mt-4 flex flex-col items-center rounded-card text-center lg:bg-card lg:p-8">
            <img src={me.photo} alt="" className="h-32 w-32 rounded-full bg-fill object-cover lg:h-36 lg:w-36" />
            <h2 className="mt-3 text-[28px] font-bold tracking-tight">{me.name}, {me.age}</h2>
            <p className="text-[17px] text-label-2">{me.major}</p>
            <p className="text-[15px] text-label-2">{me.uni}</p>
          </Item>

          {socials.length > 0 && (
            <Item variants={item}>
              <Group header="Socials">
                {socials.map((s) => (
                  <Row key={s.key} label={s.label} value={`@${me.socials[s.key]}`} />
                ))}
              </Group>
            </Item>
          )}
        </div>

        <div className="mt-6 space-y-6 lg:mt-4">
          <Item variants={item}>
            <Group header="Interests">
              <div className="flex flex-wrap gap-2 p-4">
                {me.interests.map((t) => (
                  <span key={t} className="rounded-full bg-fill px-3.5 py-1.5 text-[15px]">{t}</span>
                ))}
              </div>
            </Group>
          </Item>

          <Item variants={item}>
            <Group>
              <Row label={<span className="text-tint">Edit free periods</span>} onClick={() => nav('/timetable')} />
              <Row label={<span className="text-tint">Edit profile</span>} onClick={() => nav('/setup')} />
            </Group>
          </Item>
        </div>
      </motion.div>
    </Screen>
  )
}
