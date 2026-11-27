import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen, LargeTitle, Section, Cell, Button, Chip } from '../components/ui'

const INTERESTS = ['Coding', 'Design', 'Guitar', 'Football', 'Coffee', 'Photography', 'Chess', 'Gaming', 'Hiking', 'Music', 'Reading', 'Movies', 'Startups', 'Fitness']

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Cell>
      <label className="flex items-center gap-3">
        <span className="w-24 shrink-0">{label}</span>
        {children}
      </label>
    </Cell>
  )
}

const input = 'min-w-0 flex-1 bg-transparent text-right text-[17px] text-label outline-none placeholder:text-label-3'

export default function ProfileSetup() {
  const nav = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [uni, setUni] = useState('')
  const [major, setMajor] = useState('')
  const [interests, setInterests] = useState<string[]>([])
  const [instagram, setInstagram] = useState('')
  const [x, setX] = useState('')
  const [linkedin, setLinkedin] = useState('')

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setPhoto((old) => {
      if (old) URL.revokeObjectURL(old)
      return URL.createObjectURL(f)
    })
  }

  function toggle(tag: string) {
    setInterests((l) => (l.includes(tag) ? l.filter((t) => t !== tag) : [...l, tag]))
  }

  return (
    <Screen tabBar={false}>
      <LargeTitle title="Your profile" />
      <div className="mt-2 flex flex-col items-center">
        <button
          onClick={() => fileRef.current?.click()}
          className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-fill text-[15px] text-tint transition active:scale-[0.98]"
          aria-label="Choose photo"
        >
          {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : 'Add photo'}
        </button>
        {photo && (
          <button onClick={() => fileRef.current?.click()} className="mt-2 text-[15px] text-tint">Change photo</button>
        )}
        <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
      </div>

      <Section>
        <Field label="Name"><input className={input} placeholder="Required" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></Field>
        <Field label="Age"><input className={input} placeholder="Required" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 2))} /></Field>
        <Field label="University"><input className={input} placeholder="Required" value={uni} onChange={(e) => setUni(e.target.value)} /></Field>
        <Field label="Major"><input className={input} placeholder="Required" value={major} onChange={(e) => setMajor(e.target.value)} /></Field>
      </Section>

      <Section header="Interests" footer="Pick a few. They help you start a conversation.">
        <div className="flex flex-wrap gap-2 p-4">
          {INTERESTS.map((t) => (
            <Chip key={t} selected={interests.includes(t)} onClick={() => toggle(t)}>{t}</Chip>
          ))}
        </div>
      </Section>

      <Section header="Socials (optional)">
        <Field label="Instagram"><input className={input} placeholder="@username" autoCapitalize="none" value={instagram} onChange={(e) => setInstagram(e.target.value)} /></Field>
        <Field label="X"><input className={input} placeholder="@username" autoCapitalize="none" value={x} onChange={(e) => setX(e.target.value)} /></Field>
        <Field label="LinkedIn"><input className={input} placeholder="Profile name" autoCapitalize="none" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} /></Field>
      </Section>

      <div className="mx-4 mt-8">
        <Button disabled={!name.trim()} onClick={() => nav('/timetable')}>Next</Button>
      </div>
    </Screen>
  )
}
