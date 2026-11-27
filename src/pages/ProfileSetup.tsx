import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Btn, Field, Group, Tag, fieldInput } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'

const INTERESTS = ['Coding', 'Design', 'Music', 'Football', 'Gaming', 'Coffee', 'Reading', 'Fitness']

export default function ProfileSetup() {
  const nav = useNavigate()
  const spring = useSpring(380, 30)
  const fileRef = useRef<HTMLInputElement>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [uni, setUni] = useState('')
  const [major, setMajor] = useState('')
  const [interests, setInterests] = useState<string[]>([])
  const [showSocials, setShowSocials] = useState(false)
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

  const ready = name.trim().length > 0

  return (
    <div className="min-h-dvh bg-bg pb-10" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto w-full max-w-md px-4 lg:max-w-[560px] lg:py-12">
        <h1 className="pt-12 pb-2 text-[34px] font-bold leading-tight tracking-tight lg:pt-0">Your profile</h1>

        <div className="mt-4 flex flex-col items-center lg:flex-row lg:items-center lg:gap-6">
          <div className="flex flex-col items-center">
            <button
              onClick={() => fileRef.current?.click()}
              className={`relative flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-fill text-[15px] text-tint transition hover:bg-fill/70 active:scale-[0.98] ${focusRing}`}
              aria-label="Choose photo"
            >
              <AnimatePresence>
                {photo ? (
                  <motion.img
                    key={photo}
                    src={photo}
                    alt=""
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={spring}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <span>Add photo</span>
                )}
              </AnimatePresence>
            </button>
            {photo && (
              <button onClick={() => fileRef.current?.click()} className={`mt-2 cursor-pointer rounded text-[15px] text-tint hover:opacity-70 lg:hidden ${focusRing}`}>
                Change photo
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
          </div>

          <div className="mt-6 w-full lg:mt-0 lg:flex-1">
            <Group>
              <Field label="Name"><input className={fieldInput} placeholder="Required" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></Field>
              <Field label="Age"><input className={fieldInput} placeholder="Required" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 2))} /></Field>
            </Group>
          </div>
        </div>

        <Group className="mt-6">
          <Field label="University"><input className={fieldInput} placeholder="Required" value={uni} onChange={(e) => setUni(e.target.value)} /></Field>
          <Field label="Major"><input className={fieldInput} placeholder="Required" value={major} onChange={(e) => setMajor(e.target.value)} /></Field>
        </Group>

        <Group className="mt-6">
          <div className="flex flex-wrap gap-2 p-4">
            {INTERESTS.map((t) => (
              <Tag key={t} selected={interests.includes(t)} onClick={() => toggle(t)}>{t}</Tag>
            ))}
          </div>
        </Group>

        <AnimatePresence initial={false}>
          {showSocials ? (
            <motion.div key="socials" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={spring} className="overflow-hidden">
              <Group className="mt-6">
          <Field label="Instagram"><input className={fieldInput} placeholder="@username" autoCapitalize="none" value={instagram} onChange={(e) => setInstagram(e.target.value)} /></Field>
          <Field label="X"><input className={fieldInput} placeholder="@username" autoCapitalize="none" value={x} onChange={(e) => setX(e.target.value)} /></Field>
          <Field label="LinkedIn"><input className={fieldInput} placeholder="Profile name" autoCapitalize="none" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} /></Field>
              </Group>
            </motion.div>
          ) : (
            <button onClick={() => setShowSocials(true)} className={`mt-5 cursor-pointer rounded px-1 text-[17px] text-tint hover:opacity-70 ${focusRing}`}>
              Add socials
            </button>
          )}
        </AnimatePresence>

        <div className="mt-8">
          <Btn disabled={!ready} onClick={() => nav('/timetable')}>Next</Btn>
        </div>
      </div>
    </div>
  )
}
