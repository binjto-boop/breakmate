// Shared Apple-style primitives used by all screens.
import type { ReactNode, ButtonHTMLAttributes } from 'react'

/**
 * Page container. Phone: full width up to max-w-md. Tablet and desktop: centered column.
 * `wide` (desktop dashboards: Home, Matches, Meet, Chat) allows up to 1100px.
 * `tabBar={false}` is for full-screen flows (kept at max-w-md; they own their desktop layout).
 */
export function Screen({ children, tabBar = true, wide = false }: { children: ReactNode; tabBar?: boolean; wide?: boolean }) {
  const width = !tabBar ? 'max-w-md' : wide ? 'max-w-md md:max-w-3xl lg:max-w-[1100px]' : 'max-w-md md:max-w-2xl'
  return (
    <div className={`mx-auto min-h-full ${width} bg-bg ${tabBar ? 'pb-28 md:pb-10' : 'pb-8'}`} style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      {children}
    </div>
  )
}

/** iOS large title header. */
export function LargeTitle({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <header className="flex items-end justify-between px-4 pt-12 pb-2 md:px-8 md:pt-10">
      <div>
        {subtitle && <p className="text-[13px] font-semibold uppercase tracking-wide text-label-2">{subtitle}</p>}
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">{title}</h1>
      </div>
      {right}
    </header>
  )
}

/** Inset grouped list section, like iOS Settings. `flush` drops the side margins (use inside your own padded column). */
export function Section({ header, footer, children, flush = false }: { header?: string; footer?: string; children: ReactNode; flush?: boolean }) {
  return (
    <section className={`mt-6 ${flush ? '' : 'mx-4 md:mx-8'}`}>
      {header && <h2 className="mb-1.5 px-4 text-[13px] uppercase text-label-2">{header}</h2>}
      <div className="overflow-hidden rounded-card bg-card [&>*+*]:border-t [&>*+*]:border-separator">{children}</div>
      {footer && <p className="mt-1.5 px-4 text-[13px] text-label-2">{footer}</p>}
    </section>
  )
}

export function Cell({ children, onClick, right }: { children: ReactNode; onClick?: () => void; right?: ReactNode }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag onClick={onClick} className={`flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left text-[17px] ${onClick ? 'transition-colors hover:bg-fill/50 active:bg-fill' : ''}`}>
      <div className="min-w-0 flex-1">{children}</div>
      {right}
      {onClick && <span className="text-label-3">›</span>}
    </Tag>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'filled' | 'tinted' | 'plain' }
export function Button({ variant = 'filled', className = '', ...rest }: BtnProps) {
  const styles = {
    filled: 'bg-tint text-white hover:brightness-110',
    tinted: 'bg-tint/15 text-tint hover:bg-tint/25',
    plain: 'text-tint hover:bg-tint/10',
  }[variant]
  return (
    <button
      {...rest}
      className={`h-[50px] w-full rounded-[14px] text-[17px] font-semibold transition active:scale-[0.98] active:opacity-80 disabled:opacity-40 disabled:hover:brightness-100 ${styles} ${className}`}
    />
  )
}

export function Chip({ children, selected, onClick }: { children: ReactNode; selected?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-[15px] transition active:scale-95 ${selected ? 'bg-tint text-white' : 'bg-fill text-label hover:bg-fill/70'}`}
    >
      {children}
    </button>
  )
}
