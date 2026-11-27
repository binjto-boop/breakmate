import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  home: (<><path d="M4 11l8-7 8 7" /><path d="M6 10v9h12v-9" /></>),
  matches: (<><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5" /><path d="M16 5.2a3 3 0 010 5.6M17.5 14.3c1.6.6 2.7 2.2 3 4.7" /></>),
  chat: (<path d="M12 4c4.6 0 8 3 8 6.8S16.6 17.6 12 17.6c-1 0-1.9-.1-2.8-.4L5 19.5l1-3.6C4.7 14.8 4 13 4 10.8 4 7 7.4 4 12 4z" />),
  profile: (<><circle cx="12" cy="8.5" r="3.6" /><path d="M5 19.5c.8-3.4 3.5-5.2 7-5.2s6.2 1.8 7 5.2" /></>),
  plus: <path d="M12 5v14M5 12h14" />,
}

export type IconName = keyof typeof paths

export default function Icon({ name, size = 26, stroke = 1.8 }: { name: IconName; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  )
}

export const NAV = [
  { to: '/', label: 'Home', icon: 'home' as IconName },
  { to: '/matches', label: 'Matches', icon: 'matches' as IconName },
  { to: '/chat', label: 'Chat', icon: 'chat' as IconName },
  { to: '/profile', label: 'Profile', icon: 'profile' as IconName },
]
