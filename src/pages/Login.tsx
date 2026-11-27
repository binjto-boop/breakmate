import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { FlowShell } from '../components/a/FlowShell'
import { useSpring } from '../components/a/style'
import Logo from '../components/Logo'
import { signIn } from '../data/db'
import { GoogleMark, LinkedInMark, SignInButton, type SignInState } from '../components/a/SignInButton'

type Provider = 'google' | 'linkedin' | 'email'

// Demo only: nothing is really signed in.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// Demo sign-in: no real auth, just creates a fresh local account.
function fakeSignIn(provider: Provider, email?: string) {
  signIn(provider, email)
}

export default function Login() {
  const nav = useNavigate()
  const spring = useSpring(380, 36)
  const [emailMode, setEmailMode] = useState(false)
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState<Provider | null>(null)
  const [state, setState] = useState<SignInState>('idle')
  const valid = email.includes('@')

  function signIn(provider: Provider) {
    if (busy) return
    setBusy(provider)
    setState('loading')
    fakeSignIn(provider, provider === 'email' ? email : undefined)
    setTimeout(() => setState('done'), 900)
    setTimeout(() => nav('/setup'), 1250)
  }
  const st = (p: Provider): SignInState => (busy === p ? state : 'idle')

  return (
    <FlowShell
      step={1}
      onBack={() => (busy ? undefined : emailMode ? setEmailMode(false) : nav('/welcome'))}
      footer={
        <>
          <AnimatePresence initial={false}>
            {emailMode && (
              <motion.div key="email" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
                <div className="mb-2 overflow-hidden rounded-2xl bg-fill focus-within:ring-2 focus-within:ring-tint">
                  <input
                    autoFocus
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="University email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && valid && signIn('email')}
                    className="h-[50px] w-full bg-transparent px-4 text-[17px] outline-none placeholder:text-label-3"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {emailMode ? (
            <SignInButton label="Continue" tone="filled" state={st('email')} disabled={!valid || !!busy} onClick={() => signIn('email')} />
          ) : (
            <>
              <SignInButton label="Continue with Google" mark={<GoogleMark />} tone="light" state={st('google')} disabled={!!busy} onClick={() => signIn('google')} />
              <SignInButton label="Continue with LinkedIn" mark={<LinkedInMark />} tone="linkedin" state={st('linkedin')} disabled={!!busy} onClick={() => signIn('linkedin')} />
              <SignInButton label="Continue with email" tone="tinted" state="idle" disabled={!!busy} onClick={() => setEmailMode(true)} />
            </>
          )}
        </>
      }
    >
      <div className="flex flex-col items-center px-8 text-center">
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} className="drop-shadow-sm">
          <Logo size={112} />
        </motion.div>
        <h1 className="mt-8 text-[34px] font-bold leading-tight tracking-tight">Breakmate</h1>
        <p className="mt-2 text-[17px] text-label-2">Meet someone in your free period.</p>
      </div>
    </FlowShell>
  )
}
