import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'

export function PriceDisplay({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const controls = animate(display, value, {
      duration: 0.45,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      key={value}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 0.4 }}
      className="text-right"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text)]/50">Total</p>
      <p className="font-heading text-3xl font-extrabold tracking-wide text-[var(--cyan)] drop-shadow-[0_0_18px_rgba(0,200,255,0.35)]">
        {display} TND
      </p>
    </motion.div>
  )
}
