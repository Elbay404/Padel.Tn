import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Modal } from '../ui/Modal'
import { courts } from '../../data/courts'

const steps = ['Court & time', 'Players & skill', 'Message'] as const

export function CreateGameModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!open) setStep(0)
  }, [open])
  const [courtId, setCourtId] = useState(courts[0].id)
  const [skill, setSkill] = useState('Intermediate')
  const [gender, setGender] = useState('Mixed')
  const [maxPlayers, setMaxPlayers] = useState(4)
  const [message, setMessage] = useState('')

  const progress = ((step + 1) / steps.length) * 100

  const next = () => {
    if (step < steps.length - 1) setStep((s) => s + 1)
    else onClose()
  }
  const back = () => setStep((s) => Math.max(0, s - 1))

  return (
    <Modal open={open} onClose={onClose} className="max-w-xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-extrabold uppercase tracking-[0.2em] text-[var(--text)]">
          Create game
        </h2>
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
          Step {step + 1}/{steps.length}
        </span>
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-[var(--bg2)]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]"
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="min-h-[200px] space-y-4"
        >
          {step === 0 && (
            <>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Court
              </label>
              <select
                value={courtId}
                onChange={(e) => setCourtId(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              >
                {courts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Kickoff
              </label>
              <input
                type="datetime-local"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              />
            </>
          )}
          {step === 1 && (
            <>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Skill level
              </label>
              <select
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              >
                {['Beginner', 'Intermediate', 'Advanced', 'Pro'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Gender preference
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              >
                {['Any', 'Men', 'Women', 'Mixed'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Max players
              </label>
              <input
                type="number"
                min={2}
                max={4}
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              />
            </>
          )}
          {step === 2 && (
            <>
              <label className="block text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Optional message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Bring energy. Warm up 10min early."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm"
              />
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="flex-1 rounded-lg border border-[var(--border)] py-3 text-xs font-extrabold uppercase tracking-widest"
            data-cursor-hover
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={next}
          className="flex-1 rounded-lg bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] py-3 text-xs font-extrabold uppercase tracking-widest text-white"
          data-cursor-hover
        >
          {step === steps.length - 1 ? 'Publish' : 'Continue'}
        </button>
      </div>
    </Modal>
  )
}
