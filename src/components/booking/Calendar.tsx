import {
  addDays,
  format,
  isBefore,
  isSameDay,
  startOfDay,
} from 'date-fns'
import { motion } from 'framer-motion'

export function Calendar({
  selected,
  onSelect,
}: {
  selected: Date
  onSelect: (d: Date) => void
}) {
  const today = startOfDay(new Date())
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i))

  return (
    <div className="flex flex-wrap gap-2">
      {days.map((d) => {
        const past = isBefore(d, today)
        const active = isSameDay(d, selected)
        return (
          <motion.button
            type="button"
            key={d.toISOString()}
            disabled={past}
            onClick={() => !past && onSelect(d)}
            layout
            className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest ${
              past ? 'cursor-not-allowed opacity-30' : 'opacity-100'
            }`}
            whileHover={!past ? { scale: 1.04 } : undefined}
            whileTap={!past ? { scale: 0.96 } : undefined}
          >
            {active && (
              <motion.span
                layoutId="day-pill"
                className="absolute inset-0 rounded-full bg-[var(--blue)] shadow-[0_0_24px_rgba(0,102,255,0.55)]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className={`relative z-10 ${active ? 'text-white' : 'text-[var(--text)]/80'}`}>
              {format(d, 'EEE d')}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
