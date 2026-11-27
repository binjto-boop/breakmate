// Shared skeleton for the first-run flow: progress on top, content centered, primary button pinned at the bottom.
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { loadTestAccount } from '../../data/db'
import { focusRing, useSpring } from './style'

/** welcome, login, profile step A, profile step B */
export const FLOW_STEPS = 4

function Progress({ step }: { step: number }) {
  const spring = useSpring(380, 32)
  return (
    <div className="flex flex-1 items-center justify-center gap-1.5" role="progressbar" aria-valuenow={step + 1} aria-valuemax={FLOW_STEPS}>
      {Array.from({ length: FLOW_STEPS }, (_, i) => (
        <span key={i} className="flex h-6 items-center">
          <motion.span
            animate={{ width: i === step ? 24 : 8 }}
            transition={spring}
            className={`block h-2 rounded-full transition-colors duration-200 ${i <= step ? 'bg-tint' : 'bg-fill'} ${i < step ? 'opacity-40' : ''}`}
          />
        </span>
      ))}
    </div>
  )
}

export function FlowShell({
  step,
  onBack,
  children,
  footer,
}: {
  step: number
  onBack?: () => void
  children: ReactNode
  footer: ReactNode
}) {
  const nav = useNavigate()
  return (
    <div className="min-h-dvh bg-bg md:flex md:items-center md:justify-center md:p-8" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col md:min-h-[640px] md:rounded-2xl md:bg-card md:px-4 md:py-4">
        <header className="flex h-14 items-center px-4 md:px-0">
          <div className="w-11">
            {onBack && (
              <button
                onClick={onBack}
                aria-label="Back"
                className={`-ml-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-tint transition hover:bg-fill/50 active:opacity-50 ${focusRing}`}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
            )}
          </div>
          <Progress step={step} />
          <div className="flex w-11 justify-end">
            <button
              onClick={() => {
                loadTestAccount()
                nav('/', { replace: true })
              }}
              className={`cursor-pointer rounded-md px-1 text-[17px] text-tint hover:opacity-70 active:opacity-50 ${focusRing}`}
            >
              Skip
            </button>
          </div>
        </header>
        <main className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">{children}</main>
        <footer className="space-y-2 px-4 pb-8 pt-4 md:px-0 md:pb-4">{footer}</footer>
      </div>
    </div>
  )
}
