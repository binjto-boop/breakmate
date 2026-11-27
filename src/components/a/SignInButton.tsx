// Full-width sign-in button with brand mark, spinner and success check (demo only).
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { focusRing } from './style'

export type SignInState = 'idle' | 'loading' | 'done'

export function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.29v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.3A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.3v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l4-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.29 6.6l4 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  )
}

export function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path fill="#fff" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25 }} />
    </svg>
  )
}

export function SignInButton({
  label,
  mark,
  tone,
  state,
  disabled,
  onClick,
}: {
  label: string
  mark?: ReactNode
  tone: 'light' | 'linkedin' | 'tinted' | 'filled'
  state: SignInState
  disabled?: boolean
  onClick: () => void
}) {
  const tones = {
    light: 'bg-card text-label hover:bg-fill/50',
    linkedin: 'bg-[#0A66C2] text-white hover:brightness-110',
    tinted: 'bg-tint/15 text-tint hover:bg-tint/25',
    filled: 'bg-tint text-white hover:brightness-110',
  }[tone]
  return (
    <button
      onClick={onClick}
      disabled={disabled || state !== 'idle'}
      className={`flex h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] text-[17px] font-semibold transition duration-200 active:scale-[0.98] active:opacity-80 disabled:cursor-default ${state === 'idle' && disabled ? 'opacity-40' : ''} ${focusRing} ${tones}`}
    >
      {state === 'loading' && (<><Spinner />Signing in…</>)}
      {state === 'done' && <Check />}
      {state === 'idle' && (<>{mark}{label}</>)}
    </button>
  )
}
