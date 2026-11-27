// Shared skeleton for the first-run flow: progress on top, content centered, primary button pinned at the bottom.
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { focusRing, useSpring } from './style'

/** welcome (3 slides) + login + setup (3 steps) */
export const FLOW_STEPS = 7

function Progress({ step, onSelect }: { step: number; onSelect?: (i: number) => void }) {
  const spring = useSpring(380, 32)
  return (
    <div className="flex flex-1 items-center justify-center gap-1.5" role="progressbar" aria-valuenow={step + 1} aria-valuemax={FLOW_STEPS}>
      {Array.from({ length: FLOW_STEPS }, (_, i) => {
        const bar = (
          <motion.span
            animate={{ width: i === step ? 24 : 8 }}
            transition={spring}
            className={`block h-2 rounded-full transition-colors duration-200 ${i <= step ? 'bg-tint' : 'bg-fill'} ${i < step ? 'opacity-40' : ''}`}
          />
        )
        return onSelect && i < 3 ? (
          <button key={i} onClick={() => onSelect(i)} aria-label={`Slide ${i + 1}`} className={`flex h-6 cursor-pointer items-center rounded-full ${focusRing}`}>
            {bar}
          </button>
        ) : (
          <span key={i} className="flex h-6 items-center">{bar}</span>
        )
      })}
    </div>
  )
}

export function FlowShell({
  step,
  onBack,
  onSelect,
  children,
  footer,
}: {
  step: number
  onBack?: () => void
  onSelect?: (i: number) => void
  children: ReactNode
  footer: ReactNode
}) {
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
          <Progress step={step} onSelect={onSelect} />
          <div className="w-11" />
        </header>
        <main className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">{children}</main>
        <footer className="space-y-2 px-4 pb-8 pt-4 md:px-0 md:pb-4">{footer}</footer>
      </div>
    </div>
  )
}
