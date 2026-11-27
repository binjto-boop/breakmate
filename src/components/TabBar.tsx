import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'
import Icon, { NAV } from './b/icons'
import { spring } from './b/motion'

/** Phone bottom bar (hidden from 768px up, where Sidebar takes over). */
export default function TabBar({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null
  const left = NAV.slice(0, 2)
  const right = NAV.slice(2)
  const tab = (t: (typeof NAV)[number]) => (
    <NavLink key={t.to} to={t.to} end={t.to === '/'} className={({ isActive }) => `relative flex flex-col items-center gap-0.5 rounded-xl py-1 ${isActive ? 'text-tint' : 'text-label-2'}`}>
      {({ isActive }) => (
        <>
          {isActive && <motion.span layoutId="tab-pill" transition={spring} className="absolute inset-x-2 inset-y-0 rounded-xl bg-tint/10" />}
          <span className="relative"><Icon name={t.icon} /></span>
          <span className="relative text-[10px] font-medium">{t.label}</span>
        </>
      )}
    </NavLink>
  )
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-separator bg-card/80 backdrop-blur-xl md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-1.5 pb-1">
        {left.map(tab)}
        <NavLink to="/pair" aria-label="Pair" className="flex flex-col items-center text-label-2">
          {({ isActive }) => (
            <>
              <motion.span
                whileTap={{ scale: 0.88 }}
                transition={spring}
                className="-mt-7 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-tint text-white shadow-sm ring-4 ring-bg/60"
              >
                <Icon name="plus" size={28} stroke={2.4} />
              </motion.span>
              <span className={`mt-0.5 py-0.5 text-[10px] font-medium ${isActive ? 'text-tint' : ''}`}>Pair</span>
            </>
          )}
        </NavLink>
        {right.map(tab)}
      </div>
    </nav>
  )
}
