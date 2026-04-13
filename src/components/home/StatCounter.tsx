import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

export function StatCounter({
  value,
  suffix = '',
  label,
}: {
  value: number
  suffix?: string
  label: string
}) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, {
      type: 'spring',
      stiffness: 90,
      damping: 18,
      delay: 0.2,
      onUpdate: (v) => setDisplay(Math.round(Number(v))),
    })
    return () => c.stop()
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-[clamp(1.5rem,4vw,2.25rem)] font-extrabold text-[var(--cyan)] md:text-4xl">
        {display}
        {suffix}
      </p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.35em] text-[var(--text)]/45">
        {label}
      </p>
    </div>
  )
}
