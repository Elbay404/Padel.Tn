import { motion, AnimatePresence } from 'framer-motion'

const HOURS = Array.from({ length: 19 }, (_, i) => 6 + i) // 6 .. 24

export function TimeSlots({
  booked,
  selected,
  onToggle,
}: {
  booked: Set<string>
  selected: string[]
  onToggle: (slot: string) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
      {HOURS.map((h) => {
        const label = `${String(h).padStart(2, '0')}:00`
        const isBooked = booked.has(label)
        const isSel = selected.includes(label)
        return (
          <motion.button
            type="button"
            key={label}
            onClick={() => !isBooked && onToggle(label)}
            whileHover={!isBooked ? { scale: 1.02 } : { x: [0, -3, 3, -3, 3, 0] }}
            transition={{ duration: 0.35 }}
            className={`relative overflow-hidden rounded-lg border px-2 py-3 text-center text-xs font-bold uppercase tracking-widest ${
              isBooked
                ? 'border-red-500/40 bg-red-950/30 text-red-200/70'
                : isSel
                  ? 'border-[var(--cyan)] bg-[var(--blue)]/40 text-white shadow-[0_0_18px_rgba(0,200,255,0.35)]'
                  : 'border-[var(--border)] bg-[var(--bg2)] text-[var(--text)]/80 hover:shadow-[0_0_16px_rgba(0,102,255,0.25)]'
            }`}
          >
            {isBooked && (
              <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="0"
                  stroke="rgba(248,113,113,0.5)"
                  strokeWidth="2"
                />
              </svg>
            )}
            <AnimatePresence mode="wait">
              {isSel && !isBooked && (
                <motion.span
                  className="pointer-events-none absolute inset-0 rounded-lg bg-[var(--blue)]/25"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.4, 0.75, 0.4] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <span className="relative z-10">{label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
