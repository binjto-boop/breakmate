import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'

export const spring = { type: 'spring', stiffness: 420, damping: 34 } as const

const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } } }
const itemVariants: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: spring } }

/** Children wrapped in StaggerItem fade and rise in one after another. */
export function Stagger({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={listVariants} initial="hidden" animate="show">
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
