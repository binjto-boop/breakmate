import { useReducedMotion } from 'motion/react'

/** Spring that collapses to instant when the user prefers reduced motion. */
export function useSpring(stiffness = 420, damping = 34) {
  const reduce = useReducedMotion()
  return reduce ? ({ duration: 0 } as const) : ({ type: 'spring', stiffness, damping } as const)
}

export const focusRing = 'outline-none focus-visible:ring-2 focus-visible:ring-tint focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

