import { motion } from 'framer-motion'

/** Full-viewport animated mesh + orbs — replaces static grain texture */
export function DynamicBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[var(--bg)]" />

      {/* Slow rotating color wash */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[180vmin] w-[180vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.22]"
        style={{
          background:
            'conic-gradient(from 0deg at 50% 50%, rgba(0,102,255,0.35), rgba(0,200,255,0.2), transparent 42%, rgba(0,102,255,0.15), transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      />

      {/* Drifting soft blobs */}
      <motion.div
        className="absolute -left-[20%] top-[10%] h-[55vmin] w-[55vmin] rounded-full bg-[var(--blue)]/35 blur-[100px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, 50, 90, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[15%] top-[35%] h-[50vmin] w-[50vmin] rounded-full bg-[var(--cyan)]/25 blur-[90px]"
        animate={{
          x: [0, -70, 30, 0],
          y: [0, 60, -30, 0],
          scale: [1, 1.08, 1.12, 1],
        }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[25%] h-[45vmin] w-[70vmin] rounded-full bg-[#041a3a]/90 blur-[110px]"
        animate={{
          x: [0, 40, -60, 0],
          y: [0, -45, 20, 0],
          opacity: [0.55, 0.85, 0.6, 0.55],
        }}
        transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute bottom-[20%] right-[5%] h-[35vmin] w-[35vmin] rounded-full bg-[var(--blue)]/20 blur-[75px]"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 35, -25, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Subtle moving highlight band */}
      <motion.div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          background:
            'linear-gradient(105deg, transparent 0%, rgba(0,200,255,0.15) 45%, transparent 55%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom vignette for depth */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, transparent 0%, var(--bg) 75%)',
        }}
      />
    </div>
  )
}
