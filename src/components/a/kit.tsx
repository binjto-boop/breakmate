// iOS style grouped form pieces for ProfileSetup.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { focusRing } from './style'

export function Group({ header, footer, children, className = '', onCard = false }: { header?: string; footer?: string; children: ReactNode; className?: string; onCard?: boolean }) {
  return (
    <section className={className}>
      {header && <h2 className="mb-1.5 px-4 text-[13px] uppercase tracking-wide text-label-2">{header}</h2>}
      <div className={`overflow-hidden rounded-2xl [&>*+*]:border-t [&>*+*]:border-separator ${onCard ? 'bg-card md:bg-bg' : 'bg-card'}`}>{children}</div>
      {footer && <p className="mt-1.5 px-4 text-[13px] text-label-2">{footer}</p>}
    </section>
  )
}

export const fieldInput = 'min-w-0 flex-1 bg-transparent text-right text-[17px] text-label outline-none placeholder:text-label-3'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-h-11 cursor-text items-center gap-3 px-4 py-2.5 text-[17px] transition focus-within:bg-fill/40">
      <span className="w-24 shrink-0">{label}</span>
      {children}
    </label>
  )
}

// Legacy pieces still used by Timetable and Profile (owned by the other agent). Remove once they move to ui.tsx.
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

