import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

export default function CountUp({ to, duration = 0.9 }: { to: number; duration?: number }) {
  const reduce = useReducedMotion()
  const v = useMotionValue(reduce ? to : 0)
  const text = useTransform(v, (n) => Math.round(n))
  useEffect(() => {
    if (reduce) {
      v.set(to)
      return
    }
    const c = animate(v, to, { duration, ease: 'easeOut' })
    return () => c.stop()
  }, [to, reduce, v, duration])
  return <motion.span className="tabular-nums">{text}</motion.span>
}
