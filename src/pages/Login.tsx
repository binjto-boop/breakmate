import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '../components/ui'
import { FlowShell } from '../components/a/FlowShell'
import { useSpring } from '../components/a/style'

export default function Login() {
  const nav = useNavigate()
  const spring = useSpring(380, 36)
  const [emailMode, setEmailMode] = useState(false)
  const [email, setEmail] = useState('')
  const valid = email.includes('@')

  return (
    <FlowShell
      step={3}
      onBack={() => (emailMode ? setEmailMode(false) : nav('/welcome'))}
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
                    onKeyDown={(e) => e.key === 'Enter' && valid && nav('/setup')}
                    className="h-[50px] w-full bg-transparent px-4 text-[17px] outline-none placeholder:text-label-3"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {emailMode ? (
            <Button disabled={!valid} onClick={() => nav('/setup')}>Continue</Button>
          ) : (
            <>
              <Button onClick={() => nav('/setup')}>Continue with Google</Button>
              <Button variant="tinted" onClick={() => setEmailMode(true)}>Continue with email</Button>
            </>
          )}
        </>
      }
    >
      <div className="flex flex-col items-center px-8 text-center">
        <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} className="flex h-28 w-28 items-center justify-center rounded-[28px] bg-tint text-[56px]">
          ☕️
        </motion.div>
        <h1 className="mt-8 text-[34px] font-bold leading-tight tracking-tight">Breakmate</h1>
        <p className="mt-2 text-[17px] text-label-2">Meet someone in your free period.</p>
      </div>
    </FlowShell>
  )
}
