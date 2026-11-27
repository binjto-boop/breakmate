// Shared Apple-style primitives. Both screen owners use these; change them only on purpose.
import type { ReactNode, ButtonHTMLAttributes } from 'react'

export function Screen({ children, tabBar = true }: { children: ReactNode; tabBar?: boolean }) {
  return (
    <div className={`mx-auto min-h-full max-w-md bg-bg ${tabBar ? 'pb-28' : 'pb-8'}`} style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      {children}
    </div>
  )
}

/** iOS large title header. */
export function LargeTitle({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <header className="flex items-end justify-between px-4 pt-12 pb-2">
      <div>
        {subtitle && <p className="text-[13px] font-semibold uppercase tracking-wide text-label-2">{subtitle}</p>}
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">{title}</h1>
      </div>
      {right}
    </header>
  )
}

/** Inset grouped list section, like iOS Settings. */
export function Section({ header, footer, children }: { header?: string; footer?: string; children: ReactNode }) {
  return (
    <section className="mx-4 mt-6">
      {header && <h2 className="mb-1.5 px-4 text-[13px] uppercase text-label-2">{header}</h2>}
      <div className="overflow-hidden rounded-card bg-card [&>*+*]:border-t [&>*+*]:border-separator">{children}</div>
      {footer && <p className="mt-1.5 px-4 text-[13px] text-label-2">{footer}</p>}
    </section>
  )
}

export function Cell({ children, onClick, right }: { children: ReactNode; onClick?: () => void; right?: ReactNode }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag onClick={onClick} className="flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left text-[17px] active:bg-fill">
      <div className="min-w-0 flex-1">{children}</div>
      {right}
      {onClick && <span className="text-label-3">›</span>}
    </Tag>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'filled' | 'tinted' | 'plain' }
export function Button({ variant = 'filled', className = '', ...rest }: BtnProps) {
  const styles = {
    filled: 'bg-tint text-white',
    tinted: 'bg-tint/15 text-tint',
    plain: 'text-tint',
  }[variant]
  return (
    <button
      {...rest}
      className={`h-[50px] w-full rounded-[14px] text-[17px] font-semibold transition active:scale-[0.98] active:opacity-80 disabled:opacity-40 ${styles} ${className}`}
    />
  )
}

export function Chip({ children, selected, onClick }: { children: ReactNode; selected?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-[15px] transition ${selected ? 'bg-tint text-white' : 'bg-fill text-label'}`}
    >
      {children}
    </button>
  )
}
