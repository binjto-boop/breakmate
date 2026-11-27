import { useMemo } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Icon, { NAV } from './b/icons'
import { spring } from './b/motion'
import Avatar from './b/Avatar'
import { loadProfile } from '../data/profile'

/** Tablet (icons only) and desktop (full) sidebar, like iPad / macOS Settings. */
export default function Sidebar() {
  const { pathname } = useLocation()
  // Re-read on navigation so edits show up right away.
  const me = useMemo(() => loadProfile(), [pathname]) // eslint-disable-line
  return (
    <aside
      className="fixed inset-y-0 left-0 z-20 hidden w-20 flex-col border-r border-separator bg-card/70 backdrop-blur-2xl md:flex lg:w-64"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-center gap-2.5 px-4 pt-8 pb-6 lg:justify-start lg:px-6">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-tint text-[17px] font-bold text-white">B</span>
        <span className="hidden text-[22px] font-bold tracking-tight lg:block">Breakmate</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        <motion.div whileTap={{ scale: 0.96 }} transition={spring} className="mb-4">
          <NavLink
            to="/pair"
            aria-label="Pair"
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-tint text-[17px] font-semibold text-white transition hover:brightness-110"
          >
            <Icon name="plus" size={20} stroke={2.4} />
            <span className="hidden lg:inline">Pair</span>
          </NavLink>
        </motion.div>
        {NAV.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            aria-label={t.label}
            className={({ isActive }) =>
              `relative flex h-11 items-center justify-center gap-3 rounded-xl px-3 transition-colors lg:justify-start ${isActive ? 'text-tint' : 'text-label hover:bg-fill/50'}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="side-active" transition={spring} className="absolute inset-0 rounded-xl bg-tint/12" />}
                <span className="relative"><Icon name={t.icon} size={22} /></span>
                <span className="relative hidden text-[17px] font-medium lg:inline">{t.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <Link to="/profile" className="m-3 flex items-center justify-center gap-3 rounded-xl p-2 transition-colors hover:bg-fill/50 lg:justify-start">
        <Avatar src={me.photo} name={me.name} size={32} />
        <span className="hidden text-[17px] font-medium lg:inline">{me.name}</span>
      </Link>
    </aside>
  )
}
