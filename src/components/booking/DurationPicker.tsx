import { motion } from 'framer-motion'

const OPTIONS = [1, 1.5, 2] as const

export function DurationPicker({
  value,
  onChange,
}: {
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="relative flex rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-1">
      {OPTIONS.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          data-cursor-hover
          className="relative flex-1 rounded-lg py-2 text-center text-xs font-extrabold uppercase tracking-widest"
        >
          {value === o && (
            <motion.span
              layoutId="dur-pill"
              className="absolute inset-0 rounded-lg bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] shadow-[0_0_20px_rgba(0,102,255,0.35)]"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
          <span className={`relative z-10 ${value === o ? 'text-white' : 'text-[var(--text)]/70'}`}>
            {o}h
          </span>
        </button>
      ))}
    </div>
  )
}
