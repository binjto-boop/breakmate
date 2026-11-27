import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Button, Chip } from '../components/ui'
import { FlowShell } from '../components/a/FlowShell'
import { Field, Group, fieldInput } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'
import { me } from '../data/mock'

const INTERESTS = ['Coding', 'Design', 'Music', 'Football', 'Gaming', 'Coffee', 'Reading', 'Fitness']
const MAX_PHOTO_CHARS = 150_000

type Saved = {
  name: string
  age: string
  uni: string
  major: string
  interests: string[]
  socials: { instagram?: string; x?: string; linkedin?: string }
  photo?: string
}

/** Saved profile from localStorage, falling back to the mock user. */
function loadProfile(): Saved {
  try {
    const raw = localStorage.getItem('bm_profile')
    if (raw) {
      const p = JSON.parse(raw)
      return {
        name: String(p.name ?? ''),
        age: String(p.age ?? ''),
        uni: String(p.uni ?? ''),
        major: String(p.major ?? ''),
        interests: Array.isArray(p.interests) ? p.interests : [],
        socials: p.socials ?? {},
        photo: p.photo,
      }
    }
  } catch {
    // fall through to mock
  }
  return { name: me.name, age: String(me.age), uni: me.uni, major: me.major, interests: me.interests, socials: me.socials, photo: me.photo }
}

export default function ProfileSetup() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const edit = params.get('edit') === '1'
  const spring = useSpring(380, 30)
  const fileRef = useRef<HTMLInputElement>(null)
  const [initial] = useState<Saved | null>(() => (edit ? loadProfile() : null))
  const [step, setStep] = useState(0)
  const [photo, setPhoto] = useState<string | null>(initial?.photo ?? null)
  const [name, setName] = useState(initial?.name ?? '')
  const [age, setAge] = useState(initial?.age ?? '')
  const [uni, setUni] = useState(initial?.uni ?? '')
  const [major, setMajor] = useState(initial?.major ?? '')
  const [interests, setInterests] = useState<string[]>(initial?.interests ?? [])
  const [showSocials, setShowSocials] = useState(edit)
  const [instagram, setInstagram] = useState(initial?.socials.instagram ?? '')
  const [x, setX] = useState(initial?.socials.x ?? '')
  const [linkedin, setLinkedin] = useState(initial?.socials.linkedin ?? '')
  // Tags to show: the defaults plus any custom interests the user already has.
  const [tags] = useState(() => [...INTERESTS, ...(initial?.interests ?? []).filter((t) => !INTERESTS.includes(t))])

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => setPhoto(String(r.result))
    r.readAsDataURL(f)
  }

  function toggle(tag: string) {
    setInterests((l) => (l.includes(tag) ? l.filter((t) => t !== tag) : [...l, tag]))
  }

  function save() {
    try {
      const profile: Record<string, unknown> = {
        name: name.trim(),
        age,
        uni,
        major,
        interests,
        socials: { instagram, x, linkedin },
      }
      if (photo && photo.length < MAX_PHOTO_CHARS) profile.photo = photo
      localStorage.setItem('bm_profile', JSON.stringify(profile))
      if (!edit) localStorage.setItem('bm_onboarded', '1')
    } catch {
      // storage unavailable: carry on
    }
    if (edit) {
      if (window.history.length > 1) nav(-1)
      else nav('/profile')
    } else {
      nav('/timetable?setup=1')
    }
  }

  const photoButton = (
    <>
      <button
        onClick={() => fileRef.current?.click()}
        aria-label="Choose photo"
        className={`relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-fill text-[15px] text-tint transition hover:bg-fill/70 active:scale-[0.98] ${focusRing}`}
      >
        <AnimatePresence>
          {photo ? (
            <motion.img key={photo.length} src={photo} alt="" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} transition={spring} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <span>Add photo</span>
          )}
        </AnimatePresence>
      </button>
      <input ref={fileRef} type="file" accept="image/*" onChange={pick} className="hidden" />
    </>
  )

  const nameField = (
    <Field label="Name"><input className={fieldInput} placeholder="Required" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></Field>
  )

  const studiesFields = (
    <>
      <Field label="University"><input className={fieldInput} placeholder="Optional" value={uni} onChange={(e) => setUni(e.target.value)} /></Field>
      <Field label="Major"><input className={fieldInput} placeholder="Optional" value={major} onChange={(e) => setMajor(e.target.value)} /></Field>
      <Field label="Age"><input className={fieldInput} placeholder="Optional" inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 2))} /></Field>
    </>
  )

  const chips = (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <Chip key={t} selected={interests.includes(t)} onClick={() => toggle(t)}>{t}</Chip>
      ))}
    </div>
  )

  const socialFields = (
    <>
      <Field label="Instagram"><input className={fieldInput} placeholder="@username" autoCapitalize="none" value={instagram} onChange={(e) => setInstagram(e.target.value)} /></Field>
      <Field label="X"><input className={fieldInput} placeholder="@username" autoCapitalize="none" value={x} onChange={(e) => setX(e.target.value)} /></Field>
      <Field label="LinkedIn"><input className={fieldInput} placeholder="Profile name" autoCapitalize="none" value={linkedin} onChange={(e) => setLinkedin(e.target.value)} /></Field>
    </>
  )

  if (edit) {
    return (
      <div className="min-h-dvh bg-bg" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto max-w-md px-4 pb-10 md:max-w-xl md:px-8">
          <header className="flex h-14 items-center justify-between">
            <button onClick={() => (window.history.length > 1 ? nav(-1) : nav('/profile'))} className={`cursor-pointer rounded-md px-1 text-[17px] text-tint hover:opacity-70 active:opacity-50 ${focusRing}`}>
              Cancel
            </button>
            <button onClick={save} disabled={!name.trim()} className={`cursor-pointer rounded-md px-1 text-[17px] font-semibold text-tint hover:opacity-70 active:opacity-50 disabled:cursor-default disabled:opacity-40 ${focusRing}`}>
              Save
            </button>
          </header>
          <h1 className="mt-2 text-[34px] font-bold leading-tight tracking-tight">Edit profile</h1>
          <div className="mt-6 flex justify-center">{photoButton}</div>
          <Group className="mt-6">
            {nameField}
            {studiesFields}
          </Group>
          <div className="mt-6">{chips}</div>
          <Group className="mt-6">{socialFields}</Group>
        </div>
      </div>
    )
  }

  const canNext = step === 0 ? name.trim().length > 0 : true

  return (
    <FlowShell
      step={4 + step}
      onBack={() => (step === 0 ? nav('/login') : setStep(step - 1))}
      footer={
        <Button disabled={!canNext} onClick={() => (step < 2 ? setStep(step + 1) : save())}>
          Next
        </Button>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={spring}
          className="overflow-y-auto px-4 py-2 md:px-0"
        >
          {step === 0 && (
            <div className="flex flex-col items-center">
              {photoButton}
              <h1 className="mt-6 text-[34px] font-bold leading-tight tracking-tight">Your profile</h1>
              <Group onCard className="mt-6 w-full">{nameField}</Group>
            </div>
          )}

          {step === 1 && (
            <div>
              <h1 className="text-[34px] font-bold leading-tight tracking-tight">Your studies</h1>
              <Group onCard className="mt-6">{studiesFields}</Group>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-[34px] font-bold leading-tight tracking-tight">Interests</h1>
              <div className="mt-6">{chips}</div>
              <AnimatePresence initial={false}>
                {showSocials ? (
                  <motion.div key="socials" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={spring} className="overflow-hidden">
                    <Group onCard className="mt-6">{socialFields}</Group>
                  </motion.div>
                ) : (
                  <button onClick={() => setShowSocials(true)} className={`mt-6 cursor-pointer rounded px-1 text-[17px] text-tint hover:opacity-70 ${focusRing}`}>
                    Add socials
                  </button>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </FlowShell>
  )
}
