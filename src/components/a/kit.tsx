// Small shared pieces for the onboarding/profile screens: motion presets, buttons, grouped cards.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { motion } from 'motion/react'
import { focusRing, useSpring } from './style'

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'filled' | 'tinted' | 'plain' }
export function Btn({ variant = 'filled', className = '', ...rest }: BtnProps) {
  const styles = {
    filled: 'bg-tint text-white hover:brightness-110',
    tinted: 'bg-tint/15 text-tint hover:bg-tint/25',
    plain: 'text-tint hover:bg-tint/10',
  }[variant]
  return (
    <button
      {...rest}
      className={`h-[50px] w-full cursor-pointer rounded-[14px] text-[17px] font-semibold transition duration-200 active:scale-[0.98] active:opacity-80 disabled:cursor-default disabled:opacity-40 disabled:hover:brightness-100 ${focusRing} ${styles} ${className}`}
    />
  )
}

/** Inset grouped card with an optional small caps header. */
export function Group({ header, footer, children, className = '' }: { header?: string; footer?: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      {header && <h2 className="mb-1.5 px-4 text-[13px] uppercase tracking-wide text-label-2">{header}</h2>}
      <div className="overflow-hidden rounded-card bg-card [&>*+*]:border-t [&>*+*]:border-separator">{children}</div>
      {footer && <p className="mt-1.5 px-4 text-[13px] text-label-2">{footer}</p>}
    </section>
  )
}

export function Row({ label, value, onClick }: { label: ReactNode; value?: ReactNode; onClick?: () => void }) {
  const cls = 'flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left text-[17px]'
  if (!onClick) {
    return (
      <div className={cls}>
        <span className="flex-1">{label}</span>
        {value && <span className="text-label-2">{value}</span>}
      </div>
    )
  }
  return (
    <button onClick={onClick} className={`${cls} cursor-pointer transition hover:bg-fill/50 active:bg-fill focus-visible:bg-fill ${focusRing} focus-visible:ring-inset focus-visible:ring-offset-0`}>
      <span className="flex-1">{label}</span>
      {value && <span className="text-label-2">{value}</span>}
      <span className="text-label-3">›</span>
    </button>
  )
}

/** Toggleable interest tag with a little spring. */
export function Tag({ children, selected, onClick }: { children: ReactNode; selected?: boolean; onClick?: () => void }) {
  const spring = useSpring(500, 24)
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      whileTap={{ scale: 0.92 }}
      animate={{ scale: 1 }}
      initial={false}
      transition={spring}
      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[15px] transition-colors duration-200 ${focusRing} ${selected ? 'bg-tint text-white' : 'bg-fill text-label hover:bg-fill/70'}`}
    >
      <motion.span key={selected ? 'on' : 'off'} initial={{ scale: 0.88 }} animate={{ scale: 1 }} transition={spring} className="inline-block">
        {children}
      </motion.span>
    </motion.button>
  )
}

/** iOS style text field row: label left, value right. */
export const fieldInput =
  'min-w-0 flex-1 bg-transparent text-right text-[17px] text-label outline-none placeholder:text-label-3'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-h-11 cursor-text items-center gap-3 px-4 py-2.5 text-[17px] transition focus-within:bg-fill/40 hover:bg-fill/30">
      <span className="w-24 shrink-0">{label}</span>
      {children}
    </label>
  )
}
