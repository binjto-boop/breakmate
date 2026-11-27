import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Btn } from '../components/a/kit'
import { focusRing, useSpring } from '../components/a/style'

export default function Login() {
  const nav = useNavigate()
  const spring = useSpring(380, 36)
  const [emailMode, setEmailMode] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-dvh bg-bg lg:flex lg:items-center lg:justify-center lg:p-10" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-8 lg:min-h-0 lg:w-[400px] lg:rounded-[24px] lg:bg-card lg:px-8 lg:py-12 lg:shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center lg:flex-none lg:py-0 lg:pb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={spring}
            className="mb-6 flex h-24 w-24 items-center justify-center rounded-[24px] bg-tint text-[48px]"
          >
            ☕️
          </motion.div>
          <h1 className="text-[34px] font-bold tracking-tight">Breakmate</h1>
          <p className="mt-2 max-w-xs text-[17px] text-label-2">Find someone to spend your free period with.</p>
        </div>

        <div>
          <AnimatePresence initial={false}>
            {emailMode && (
              <motion.div
                key="email"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={spring}
                className="overflow-hidden"
              >
                <div className="mb-3 overflow-hidden rounded-card bg-fill focus-within:ring-2 focus-within:ring-tint">
                  <input
                    autoFocus
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="University email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && email.includes('@') && nav('/setup')}
                    className="h-12 w-full bg-transparent px-4 text-[17px] outline-none placeholder:text-label-3"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-3">
            {emailMode ? (
              <>
                <Btn disabled={!email.includes('@')} onClick={() => nav('/setup')}>Continue</Btn>
                <Btn variant="plain" className="h-11" onClick={() => setEmailMode(false)}>Back</Btn>
              </>
            ) : (
              <>
                <Btn onClick={() => nav('/setup')}>Continue with Google</Btn>
                <Btn variant="tinted" onClick={() => setEmailMode(true)}>Continue with email</Btn>
              </>
            )}
          </div>
          <p className="px-4 pt-4 text-center text-[13px] text-label-2">
            By continuing you agree to the <span className={`cursor-pointer rounded text-tint ${focusRing}`}>Terms</span> and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  )
}
