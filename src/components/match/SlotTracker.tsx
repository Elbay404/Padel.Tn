import { motion } from 'framer-motion'

export function SlotTracker({
  slots,
  filled,
  youIndex = -1,
}: {
  slots: number
  filled: number
  youIndex?: number
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: slots }).map((_, i) => {
        const taken = i < filled
        const you = i === youIndex
        const open = !taken && !you
        return (
          <motion.span
            key={i}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`relative flex h-8 w-8 items-center justify-center rounded-full border text-[8px] font-extrabold uppercase ${
              you
                ? 'border-[var(--orange)] bg-[var(--orange)] text-[var(--bg)] shadow-[0_0_14px_rgba(255,107,0,0.65)]'
                : taken
                  ? 'border-[var(--blue)] bg-[var(--blue)]/40 text-white'
                  : 'border-dashed border-[var(--orange)]/70 text-[var(--orange)]'
            }`}
          >
            {open && (
              <motion.span
                className="absolute inset-0 rounded-full border border-[var(--orange)]/40"
                animate={{ opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            )}
            {you ? 'YOU' : taken ? '✓' : '+'}
          </motion.span>
        )
      })}
    </div>
  )
}
