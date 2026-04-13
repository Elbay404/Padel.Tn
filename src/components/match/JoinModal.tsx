import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SoloMatch } from '../../data/players'
import { Modal } from '../ui/Modal'
import { PlayerAvatar } from './PlayerAvatar'
import { fireOrangeConfetti } from '../animations/ConfettiBlast'
import { useStore } from '../../store/useStore'

export function JoinModal({
  open,
  onClose,
  match,
}: {
  open: boolean
  onClose: () => void
  match: SoloMatch | null
}) {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'done'>('idle')
  const joinMatch = useStore((s) => s.joinMatch)

  useEffect(() => {
    if (open) setPhase('idle')
  }, [open, match?.id])

  if (!match) return null

  const remainingEmpty = Math.max(0, match.slots - match.filled - 1)

  const confirm = () => {
    setPhase('loading')
    setTimeout(() => {
      setPhase('done')
      fireOrangeConfetti()
      joinMatch({
        matchId: match.id,
        court: match.court,
        time: match.time,
        host: match.name,
        price: match.price,
      })
    }, 1000)
  }

  const reset = () => {
    setPhase('idle')
    onClose()
  }

  return (
    <Modal open={open} onClose={reset}>
      <div className="space-y-6">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[var(--orange)]">
            Join lineup
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold uppercase tracking-wide text-[var(--text)]">
            {match.court}
          </h2>
          <p className="text-sm text-[var(--text)]/60">
            {match.time} · {match.duration}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {Array.from({ length: match.filled }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 260, damping: 18 }}
            >
              <PlayerAvatar initials="P" skill="Intermediate" status="online" />
            </motion.div>
          ))}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[var(--orange)] text-[10px] font-extrabold text-[var(--orange)]"
          >
            YOU
          </motion.div>
          {Array.from({ length: remainingEmpty }).map((_, i) => (
            <motion.span
              key={`o-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[var(--text)]/25 text-lg text-[var(--text)]/30"
            >
              +
            </motion.span>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg2)] p-4 text-sm text-[var(--text)]/80">
          <p>
            Your split: <span className="font-bold text-[var(--cyan)]">{match.price} TND</span>
          </p>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'done' ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <motion.p
                className="font-heading text-2xl font-extrabold uppercase tracking-[0.2em] text-[var(--orange)]"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                YOU&apos;RE IN!
              </motion.p>
              <div className="grid gap-3 sm:grid-cols-2">
                {['Host WhatsApp', 'Group chat'].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-xs uppercase tracking-widest text-[var(--text)]/70"
                  >
                    {t}
                    <div className="mt-2 font-mono text-sm text-[var(--cyan)]">+216 XX XXX XXX</div>
                  </motion.div>
                ))}
              </div>
              <button
                type="button"
                onClick={reset}
                className="w-full rounded-lg border border-[var(--border)] py-2 text-xs font-extrabold uppercase tracking-widest"
                data-cursor-hover
              >
                Close
              </button>
            </motion.div>
          ) : (
            <motion.div key="cta" exit={{ opacity: 0, y: -8 }}>
              <motion.button
                type="button"
                disabled={phase === 'loading'}
                onClick={confirm}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--orange)] to-amber-500 py-3 font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--bg)]"
                data-cursor-hover
              >
                {phase === 'loading' ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--bg)] border-t-transparent" />
                ) : null}
                ⚡ Confirm & Join
              </motion.button>
              {phase === 'loading' && (
                <motion.svg viewBox="0 0 64 64" className="mx-auto mt-6 h-16 w-16" initial={{ opacity: 0 }}>
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="var(--orange)"
                    strokeWidth="4"
                    strokeDasharray="180"
                    initial={{ strokeDashoffset: 180 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 0.8 }}
                  />
                </motion.svg>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  )
}
