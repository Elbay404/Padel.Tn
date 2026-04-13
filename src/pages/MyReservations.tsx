import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { Modal } from '../components/ui/Modal'
import { paymentMethodLabel } from '../components/booking/PaymentMethodPicker'

export function MyReservations() {
  const reservations = useStore((s) => s.reservations)
  const cancelReservation = useStore((s) => s.cancelReservation)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const upcoming = reservations.filter((r) => r.status === 'confirmed')

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-28 md:px-8 md:pt-32">
      <h1 className="font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold uppercase tracking-[0.15em] text-[var(--text)]">
        My reservations
      </h1>
      <p className="mt-2 text-[var(--text)]/60">Timeline of your upcoming battles.</p>

      {upcoming.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 flex flex-col items-center justify-center gap-6 text-center"
        >
          <motion.svg
            width="120"
            height="200"
            viewBox="0 0 120 200"
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="52" y="120" width="16" height="70" rx="4" fill="#0b1220" />
            <ellipse cx="60" cy="70" rx="48" ry="62" stroke="#0066ff" strokeWidth="6" fill="#050d1f" />
          </motion.svg>
          <p className="font-heading text-lg font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/60">
            No upcoming games
          </p>
        </motion.div>
      ) : (
        <div className="relative mt-12 border-l border-[var(--border)] pl-8">
          {upcoming.map((r, i) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 pl-10"
            >
              <span className="absolute -left-[41px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--blue)] bg-[var(--bg)] shadow-[0_0_16px_rgba(0,102,255,0.45)]" />
              <div className="absolute -left-px top-10 h-px w-8 bg-gradient-to-r from-[var(--blue)] to-transparent" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--cyan)]">
                    {r.date}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-extrabold uppercase tracking-wide text-[var(--text)]">
                    {r.courtName}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text)]/60">
                    {r.slots.join(', ')} · {r.durationHours}h · {r.players} players
                    {r.paymentMethod && (
                      <>
                        {' '}
                        · Pay: {paymentMethodLabel(r.paymentMethod)}
                      </>
                    )}
                  </p>
                  {(r.clientFullName || r.clientEmail || r.clientPhone) && (
                    <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-xs text-[var(--text)]/65">
                      <p className="font-extrabold uppercase tracking-widest text-[var(--text)]/40">
                        Guest / check-in
                      </p>
                      {r.clientFullName && <p className="mt-1 font-medium text-[var(--text)]/85">{r.clientFullName}</p>}
                      {r.clientEmail && <p className="mt-0.5">{r.clientEmail}</p>}
                      {r.clientPhone && <p className="mt-0.5">{r.clientPhone}</p>}
                    </div>
                  )}
                </div>
                <span className="rounded-full bg-[var(--green)]/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[var(--green)]">
                  {r.status}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="font-heading text-2xl font-extrabold text-[var(--cyan)]">{r.price} TND</p>
                <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg2)]">
                  <span className="font-mono text-[10px] text-[var(--text)]/35">QR</span>
                  <motion.span
                    className="pointer-events-none absolute left-1 right-1 h-0.5 bg-[var(--cyan)]/80"
                    initial={{ top: 4 }}
                    animate={{ top: [4, 88, 4] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              </div>
              <button
                type="button"
                className="mt-4 text-xs font-extrabold uppercase tracking-widest text-red-300/90 hover:text-red-200"
                onClick={() => setConfirmId(r.id)}
                data-cursor-hover
              >
                Cancel booking
              </button>
            </motion.article>
          ))}
        </div>
      )}

      <Modal open={!!confirmId} onClose={() => setConfirmId(null)}>
        <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">Cancel booking?</h3>
        <p className="mt-2 text-sm text-[var(--text)]/65">This releases your slot for other players.</p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="flex-1 rounded-lg border border-[var(--border)] py-2 text-xs font-extrabold uppercase tracking-widest"
            onClick={() => setConfirmId(null)}
            data-cursor-hover
          >
            Keep it
          </button>
          <motion.button
            type="button"
            className="flex-1 rounded-lg bg-red-600/90 py-2 text-xs font-extrabold uppercase tracking-widest text-white"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              if (confirmId) cancelReservation(confirmId)
              setConfirmId(null)
            }}
            data-cursor-hover
          >
            Confirm cancel
          </motion.button>
        </div>
      </Modal>
    </main>
  )
}
