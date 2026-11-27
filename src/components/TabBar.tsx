import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

const svg = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const icons: Record<string, ReactNode> = {
  home: (
    <svg {...svg}>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 10v9h12v-9" />
    </svg>
  ),
  matches: (
    <svg {...svg}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5" />
      <path d="M16 5.2a3 3 0 010 5.6M17.5 14.3c1.6.6 2.7 2.2 3 4.7" />
    </svg>
  ),
  chat: (
    <svg {...svg}>
      <path d="M12 4c4.6 0 8 3 8 6.8S16.6 17.6 12 17.6c-1 0-1.9-.1-2.8-.4L5 19.5l1-3.6C4.7 14.8 4 13 4 10.8 4 7 7.4 4 12 4z" />
    </svg>
  ),
  profile: (
    <svg {...svg}>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 19.5c.8-3.4 3.5-5.2 7-5.2s6.2 1.8 7 5.2" />
    </svg>
  ),
}

const side = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/matches', label: 'Matches', icon: 'matches' },
  null,
  { to: '/chat', label: 'Chat', icon: 'chat' },
  { to: '/profile', label: 'Profile', icon: 'profile' },
]

export default function TabBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-separator bg-card/80 backdrop-blur-xl" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-1.5 pb-1">
        {side.map((t) =>
          t ? (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.to === '/'}
              className={({ isActive }) => `flex flex-col items-center gap-0.5 py-1 ${isActive ? 'text-tint' : 'text-label-2'}`}
            >
              {icons[t.icon]}
              <span className="text-[10px] font-medium">{t.label}</span>
            </NavLink>
          ) : (
            <NavLink key="pair" to="/pair" className={({ isActive }) => `flex flex-col items-center ${isActive ? 'text-tint' : 'text-label-2'}`}>
              <span className="-mt-7 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-tint text-white shadow-sm ring-4 ring-bg/60 transition active:scale-95">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span className="mt-0.5 py-0.5 text-[10px] font-medium">Pair</span>
            </NavLink>
          ),
        )}
      </div>
    </nav>
  )
}
