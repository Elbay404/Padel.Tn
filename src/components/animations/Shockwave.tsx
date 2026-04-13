import { motion } from 'framer-motion'

export function ShockwaveBurst({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--cyan)]"
          initial={{ scale: 0, opacity: 0.85 }}
          animate={{ scale: 5, opacity: 0 }}
          transition={{ duration: 0.9, delay: i * 0.08, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
