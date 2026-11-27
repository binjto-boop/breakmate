// Single source of the visual system. Spec:
//  - Gutter: 16px phone, 32px from md. Screen owns it, so everything inside starts on the same left edge.
//  - Header: 44px nav row (safe area above), then 34px bold title, 16px to first content.
//  - Rhythm: 8px base. 16px between cards and inside cards, 24px between sections.
//  - Cards: radius 16, bg-card, no border, no shadow. Rows 44px min with inset separators.
//  - Buttons: 50px, radius 14. Text buttons 17px tint.
//  - Type: 34 title / 22 headline / 17 body / 15 secondary / 13 caption. Secondary text is text-label-2.
//  - Avatars: 32 / 44 / 96 only (see b/Avatar).
import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, type HTMLMotionProps } from 'motion/react'

/** Page column. `wide` is kept for compatibility and ignored: every tab page uses the same column. */
export function Screen({ children, tabBar = true }: { children: ReactNode; tabBar?: boolean; wide?: boolean }) {
  const width = tabBar ? 'max-w-md md:max-w-2xl' : 'max-w-md'
  const pad = tabBar ? 'pb-[calc(env(safe-area-inset-bottom)+6rem)] md:pb-10' : 'pb-8'
  return (
    <div className={`mx-auto flex min-h-full flex-col bg-bg px-4 md:px-8 ${width} ${pad}`} style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      {children}
    </div>
  )
}

/** 44px nav row: chevron on the left (phone and tablet only), optional action on the right. */
export function NavBar({ back = false, action }: { back?: boolean; action?: ReactNode }) {
  const nav = useNavigate()
  return (
    <div className="flex h-11 items-center justify-between">
      {back ? (
        <button onClick={() => nav(-1)} aria-label="Back" className="flex h-11 w-11 items-center justify-start text-tint transition active:opacity-50 md:invisible">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 2L2 10l8 8" /></svg>
        </button>
      ) : (
        <span />
      )}
      {action}
    </div>
  )
}

/** Large title header. Always has the 44px nav row above it so titles sit at the same height on every page. */
export function LargeTitle({
  title, subtitle, right, leading, back, action,
}: { title: string; subtitle?: string; right?: ReactNode; leading?: ReactNode; back?: boolean; action?: ReactNode }) {
  return (
    <header>
      {back || action ? <NavBar back={back} action={action} /> : <div className="h-11" />}
      <div className="flex items-center gap-3 pb-4">
        {leading}
        <div className="min-w-0 flex-1">
          <h1 className="text-[34px] font-bold leading-[41px] tracking-tight">{title}</h1>
          {subtitle && <p className="text-[15px] text-label-2">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  )
}

/** The one card. Padded by default; `padded={false}` for cards made of rows. `interactive` makes it tappable. */
export function Card({ children, className = '', padded = true, interactive = false, onClick, ...rest }: HTMLMotionProps<'div'> & { padded?: boolean; interactive?: boolean }) {
  const tap = interactive
    ? {
        role: 'button' as const,
        tabIndex: 0,
        whileTap: { scale: 0.98 },
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === 'Enter' && e.target === e.currentTarget) e.currentTarget.click()
        },
      }
    : {}
  return (
    <motion.div
      {...tap}
      {...rest}
      onClick={onClick}
      className={`rounded-card bg-card ${padded ? 'p-4' : 'overflow-hidden'} ${interactive ? 'transition-colors hover:bg-fill/30' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** Row styling shared by every list (Cell, chat rows): 44px min, inset hairline between rows. */
export const rowClass =
  'relative flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left text-[17px] [&:not(:first-child)]:before:absolute [&:not(:first-child)]:before:inset-x-4 [&:not(:first-child)]:before:top-0 [&:not(:first-child)]:before:h-px [&:not(:first-child)]:before:bg-separator'
export const rowInteractive = 'transition-colors hover:bg-fill/50 active:bg-fill'

/** List card (like iOS Settings). */
export function Section({ header, footer, children, className = 'mt-6' }: { header?: string; footer?: string; children: ReactNode; className?: string; flush?: boolean }) {
  return (
    <section className={className}>
      {header && <h2 className="mb-2 px-4 text-[13px] uppercase text-label-2">{header}</h2>}
      <Card padded={false}>{children}</Card>
      {footer && <p className="mt-2 px-4 text-[13px] text-label-2">{footer}</p>}
    </section>
  )
}

export function Cell({ children, onClick, right }: { children: ReactNode; onClick?: () => void; right?: ReactNode }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag onClick={onClick} className={`${rowClass} ${onClick ? rowInteractive : ''}`}>
      <div className="min-w-0 flex-1">{children}</div>
      {right}
      {onClick && <span className="text-label-3">›</span>}
    </Tag>
  )
}

type Variant = 'filled' | 'tinted' | 'plain'
/** Class string for primary buttons, so links can look the same as <Button>. */
export const buttonClass = (variant: Variant = 'filled') =>
  `flex h-[50px] w-full items-center justify-center rounded-[14px] text-[17px] font-semibold transition active:scale-[0.98] active:opacity-80 disabled:opacity-40 disabled:hover:brightness-100 ${
    { filled: 'bg-tint text-white hover:brightness-110', tinted: 'bg-tint/15 text-tint hover:bg-tint/25', plain: 'text-tint hover:bg-tint/10' }[variant]
  }`

export function Button({ variant = 'filled', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...rest} className={`${buttonClass(variant)} ${className}`} />
}

/** Plain tint text button. */
export const textButtonClass = 'inline-flex min-h-11 items-center text-[17px] text-tint transition hover:opacity-70 active:opacity-50'
export function TextButton({ className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...rest} className={`${textButtonClass} ${className}`} />
}

/** Bottom call to action. Pushed to the bottom of the Screen so it sits the same distance above the tab bar on every page. */
export function Cta({ children }: { children: ReactNode }) {
  return <div className="mt-auto pt-6">{children}</div>
}

/** Small read-only label (shared interest, chosen activity). */
export function Pill({ children, tint = false }: { children: ReactNode; tint?: boolean }) {
  return <span className={`rounded-full px-3 py-1 text-[13px] ${tint ? 'bg-tint/15 font-medium text-tint' : 'bg-fill text-label-2'}`}>{children}</span>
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
