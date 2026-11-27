// Placeholder tab bar. Owned by the "main app" agent.
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Home' },
  { to: '/matches', label: 'Matches' },
  { to: '/pair', label: 'Pair' },
  { to: '/chat', label: 'Chat' },
  { to: '/profile', label: 'Profile' },
]

export default function TabBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-separator bg-card/80 backdrop-blur-xl" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-auto flex max-w-md justify-around py-2">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end className={({ isActive }) => `text-[11px] ${isActive ? 'text-tint' : 'text-label-2'}`}>
            {t.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
