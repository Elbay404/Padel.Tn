import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const letters = 'ARENA TN'.split('')

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(100, ((now - t0) / 2000) * 100)
      setProgress(p)
      if (p < 100) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const timer = setTimeout(() => setShow(false), 2000)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[12000] flex flex-col items-center justify-center bg-[var(--bg)]"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap justify-center gap-1 font-heading text-[clamp(2.5rem,8vw,4rem)] font-extrabold uppercase tracking-[0.45em]">
            {letters.map((ch, i) => (
              <motion.span
                key={`${ch}-${i}`}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className={
                  ch === ' ' ? 'w-3' : ch === 'T' || ch === 'N'
                    ? 'bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] bg-clip-text text-transparent'
                    : 'text-[var(--text)]'
                }
              >
                {ch === ' ' ? '\u00a0' : ch}
              </motion.span>
            ))}
          </div>

          <div className="mt-10 w-[min(90vw,360px)]">
            <div className="h-1 overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                className="h-full bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
          </div>

          <svg className="mt-12 w-48 opacity-90" viewBox="0 0 200 120">
            <rect
              x="8"
              y="8"
              width="184"
              height="104"
              rx="10"
              fill="none"
              stroke="#00c8ff"
              strokeWidth="2"
              strokeDasharray="520"
              strokeDashoffset="520"
              style={{ animation: 'arena-court 1.8s ease forwards 0.2s' }}
            />
            <line
              x1="100"
              y1="8"
              x2="100"
              y2="112"
              stroke="#0066ff"
              strokeWidth="2"
              strokeDasharray="120"
              strokeDashoffset="120"
              style={{ animation: 'arena-court 1.2s ease forwards 0.5s' }}
            />
          </svg>
          <style>{`
            @keyframes arena-court {
              to { stroke-dashoffset: 0; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
