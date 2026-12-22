import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/** Counts up the leading number in a value like "48", "22 weeks" or "95%". Non-numeric values render as-is. */
export default function Counter({ value, duration = 1.8 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const target = match ? parseInt(match[1], 10) : 0
  const numeric = !!match
  const [n, setN] = useState(reduce || !match ? target : 0)

  useEffect(() => {
    if (!numeric || reduce) {
      setN(target)
      return
    }
    if (!inView) return
    const c = animate(0, target, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, target, duration, reduce, numeric])

  if (!match) return <span>{value}</span>
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>{n}{match[2]}</span>
    </span>
  )
}
