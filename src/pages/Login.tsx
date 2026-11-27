import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen, Button } from '../components/ui'

export default function Login() {
  const nav = useNavigate()
  const [emailMode, setEmailMode] = useState(false)
  const [email, setEmail] = useState('')

  return (
    <Screen tabBar={false}>
      <div className="flex min-h-dvh flex-col px-4 pb-8">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[24px] bg-tint text-[48px]">☕️</div>
          <h1 className="text-[34px] font-bold tracking-tight">Breakmate</h1>
          <p className="mt-2 max-w-xs text-[17px] text-label-2">Find someone to spend your free period with.</p>
        </div>
        <div className="space-y-3">
          {emailMode && (
            <div className="overflow-hidden rounded-card bg-card">
              <input
                autoFocus
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="University email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full bg-transparent px-4 text-[17px] outline-none placeholder:text-label-3"
              />
            </div>
          )}
          {emailMode ? (
            <Button disabled={!email.includes('@')} onClick={() => nav('/setup')}>Continue</Button>
          ) : (
            <>
              <Button onClick={() => nav('/setup')}>Continue with Google</Button>
              <Button variant="tinted" onClick={() => setEmailMode(true)}>Continue with email</Button>
            </>
          )}
          <p className="px-4 pt-2 text-center text-[13px] text-label-2">By continuing you agree to the Terms and Privacy Policy.</p>
        </div>
      </div>
    </Screen>
  )
}
