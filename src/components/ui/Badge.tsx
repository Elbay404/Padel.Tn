import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Badge({
  children,
  dotColor = 'var(--cyan)',
  className = '',
}: {
  children: ReactNode
  dotColor?: string
  className?: string
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg2)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text)]/90 ${className}`}
    >
      <span
        className="h-2 w-2 rounded-full logo-dot"
        style={{ background: dotColor, boxShadow: `0 0 10px ${dotColor}` }}
      />
      {children}
    </motion.span>
  )
}
