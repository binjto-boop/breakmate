import { useNavigate } from 'react-router-dom'
import { Screen, LargeTitle, Section, Cell } from '../components/ui'
import { me } from '../data/mock'

const SOCIALS: { key: 'instagram' | 'x' | 'linkedin'; label: string }[] = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'x', label: 'X' },
  { key: 'linkedin', label: 'LinkedIn' },
]

export default function Profile() {
  const nav = useNavigate()
  const socials = SOCIALS.filter((s) => me.socials[s.key])

  return (
    <Screen>
      <LargeTitle
        title="Profile"
        right={
          <button onClick={() => nav('/setup')} className="pb-1.5 text-[17px] text-tint active:opacity-60">
            Edit profile
          </button>
        }
      />

      <div className="mt-4 flex flex-col items-center px-4 text-center">
        <img src={me.photo} alt="" className="h-32 w-32 rounded-full bg-fill object-cover" />
        <h2 className="mt-3 text-[28px] font-bold tracking-tight">{me.name}, {me.age}</h2>
        <p className="text-[17px] text-label-2">{me.major}</p>
        <p className="text-[15px] text-label-2">{me.uni}</p>
      </div>

      <Section header="Interests">
        <div className="flex flex-wrap gap-2 p-4">
          {me.interests.map((t) => (
            <span key={t} className="rounded-full bg-fill px-3.5 py-1.5 text-[15px]">{t}</span>
          ))}
        </div>
      </Section>

      {socials.length > 0 && (
        <Section header="Socials">
          {socials.map((s) => (
            <Cell key={s.key} right={<span className="text-label-2">@{me.socials[s.key]}</span>}>{s.label}</Cell>
          ))}
        </Section>
      )}

      <Section>
        <Cell onClick={() => nav('/timetable')}>
          <span className="text-tint">Edit free periods</span>
        </Cell>
      </Section>
    </Screen>
  )
}
