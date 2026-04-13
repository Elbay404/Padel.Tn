import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { format } from 'date-fns'
import { AnimatePresence, motion } from 'framer-motion'
import { getCourtById } from '../data/courts'
import { SvgDrawPath } from '../components/animations/SvgDrawPath'
import { Calendar } from '../components/booking/Calendar'
import { TimeSlots } from '../components/booking/TimeSlots'
import { DurationPicker } from '../components/booking/DurationPicker'
import { PriceDisplay } from '../components/booking/PriceDisplay'
import { PaymentMethodPicker, paymentMethodLabel } from '../components/booking/PaymentMethodPicker'
import {
  BookingClientFields,
  validateBookingClient,
  type ClientFieldErrors,
} from '../components/booking/BookingClientFields'
import type { PaymentMethod } from '../store/useStore'
import { Modal } from '../components/ui/Modal'
import { fireBookingConfetti } from '../components/animations/ConfettiBlast'
import { useStore } from '../store/useStore'

type BtnPhase = 'idle' | 'loading' | 'success'

export function Booking() {
  const { courtId } = useParams()
  const court = courtId ? getCourtById(courtId) : undefined
  const navigate = useNavigate()
  const addReservation = useStore((s) => s.addReservation)

  const [day, setDay] = useState(new Date())
  const [slots, setSlots] = useState<string[]>([])
  const [duration, setDuration] = useState(1)
  const [players, setPlayers] = useState(4)
  const [btn, setBtn] = useState<BtnPhase>('idle')
  const [modal, setModal] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('stadium')
  const [clientFullName, setClientFullName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [clientErrors, setClientErrors] = useState<ClientFieldErrors>({})

  const booked = useMemo(() => new Set(court?.bookedSlots ?? []), [court])

  const price = useMemo(() => {
    if (!court) return 0
    const slotFactor = Math.max(1, slots.length)
    return Math.round(court.price * duration * slotFactor * (1 + (players - 2) * 0.04))
  }, [court, duration, players, slots.length])

  if (!court) {
    return (
      <main className="px-4 pt-32 text-center">
        <p className="text-[var(--text)]/70">Court not found.</p>
        <button type="button" className="mt-4 text-[var(--cyan)]" onClick={() => navigate('/courts')}>
          Back to courts
        </button>
      </main>
    )
  }

  const toggle = (s: string) => {
    setSlots((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s].sort()))
  }

  const confirm = () => {
    if (!slots.length) return
    const v = validateBookingClient({ clientFullName, clientEmail, clientPhone })
    if (v) {
      setClientErrors(v)
      return
    }
    setClientErrors({})
    setBtn('loading')
    setTimeout(() => {
      setBtn('success')
      addReservation({
        courtId: court.id,
        courtName: court.name,
        date: format(day, 'yyyy-MM-dd'),
        slots,
        durationHours: duration,
        players,
        price,
        paymentMethod,
        clientFullName: clientFullName.trim(),
        clientEmail: clientEmail.trim(),
        clientPhone: clientPhone.trim(),
      })
      setTimeout(() => {
        setModal(true)
        fireBookingConfetti()
      }, 400)
    }, 1500)
  }

  const ringPct =
    court.bookingPercent >= 100 ? 0 : Math.max(8, 100 - court.bookingPercent)

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="space-y-6">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]">
            Court dossier
          </p>
          <h1 className="font-heading text-3xl font-extrabold uppercase tracking-[0.12em] text-[var(--text)] md:text-4xl">
            {court.name}
          </h1>
          <p className="text-[var(--text)]/65">
            {court.type} · {court.surface}
          </p>
          <ul className="flex flex-wrap gap-2">
            {court.amenities.map((a) => (
              <li
                key={a}
                className="rounded-full border border-[var(--border)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--text)]/70"
              >
                {a}
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--blue)]/20 to-[var(--bg2)] p-6">
            <SvgDrawPath className="h-40 w-full" viewBox="0 0 200 120">
              <rect
                x="8"
                y="8"
                width="184"
                height="104"
                rx="10"
                stroke="rgba(0,200,255,0.5)"
                strokeWidth="2"
                fill="none"
              />
              <line x1="100" y1="8" x2="100" y2="112" stroke="rgba(0,102,255,0.6)" strokeWidth="2" />
              <circle cx="100" cy="60" r="18" stroke="rgba(0,200,255,0.45)" strokeWidth="2" fill="none" />
            </SvgDrawPath>
          </div>

          <div className="flex items-center gap-6">
            <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
              <circle cx="60" cy="60" r="52" stroke="var(--border)" strokeWidth="10" fill="none" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                stroke="url(#g)"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={326}
                initial={{ strokeDashoffset: 326 }}
                animate={{ strokeDashoffset: 326 - (326 * ringPct) / 100 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="#0066ff" />
                  <stop offset="1" stopColor="#00c8ff" />
                </linearGradient>
              </defs>
            </svg>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--text)]/50">
                Availability today
              </p>
              <p className="font-heading text-3xl font-extrabold text-[var(--cyan)]">{ringPct}%</p>
              <p className="text-sm text-[var(--text)]/60">Slots still open for quick bookings.</p>
            </div>
          </div>
        </section>

        <section className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
                Select date
              </p>
              <Calendar selected={day} onSelect={setDay} />
            </div>
            <PriceDisplay value={price} />
          </div>

          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
              Time slots
            </p>
            <TimeSlots booked={booked} selected={slots} onToggle={toggle} />
          </div>

          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
              Duration
            </p>
            <DurationPicker value={duration} onChange={setDuration} />
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
              Players
            </p>
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="h-10 w-10 rounded-lg border border-[var(--border)] text-lg font-bold"
                onClick={() => setPlayers((p) => Math.max(2, p - 1))}
                data-cursor-hover
              >
                −
              </motion.button>
              <motion.span
                key={players}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="font-heading text-2xl font-extrabold text-[var(--cyan)]"
              >
                {players}
              </motion.span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="h-10 w-10 rounded-lg border border-[var(--border)] text-lg font-bold"
                onClick={() => setPlayers((p) => Math.min(4, p + 1))}
                data-cursor-hover
              >
                +
              </motion.button>
            </div>
          </div>

          <BookingClientFields
            clientFullName={clientFullName}
            clientEmail={clientEmail}
            clientPhone={clientPhone}
            onFullName={(v) => {
              setClientFullName(v)
              if (clientErrors.clientFullName) setClientErrors((e) => ({ ...e, clientFullName: undefined }))
            }}
            onEmail={(v) => {
              setClientEmail(v)
              if (clientErrors.clientEmail) setClientErrors((e) => ({ ...e, clientEmail: undefined }))
            }}
            onPhone={(v) => {
              setClientPhone(v)
              if (clientErrors.clientPhone) setClientErrors((e) => ({ ...e, clientPhone: undefined }))
            }}
            errors={clientErrors}
          />

          <div>
            <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
              Payment method
            </p>
            <PaymentMethodPicker value={paymentMethod} onChange={setPaymentMethod} />
          </div>

          <motion.button
            type="button"
            disabled={btn === 'loading' || !slots.length}
            onClick={confirm}
            className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl py-4 font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-white disabled:opacity-40 ${
              btn === 'success'
                ? 'bg-[var(--green)] text-[var(--bg)] shadow-[0_0_30px_rgba(0,255,136,0.35)]'
                : 'bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]'
            }`}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
          >
            <AnimatePresence mode="wait">
              {btn === 'idle' && (
                <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Confirm booking
                </motion.span>
              )}
              {btn === 'loading' && (
                <motion.span
                  key="l"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing
                </motion.span>
              )}
              {btn === 'success' && (
                <motion.span
                  key="s"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-2 text-[var(--green)]"
                >
                  ✓ Locked in
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </section>
      </div>

      <Modal open={modal} onClose={() => setModal(false)}>
        <h3 className="font-heading text-xl font-extrabold uppercase tracking-[0.15em] text-[var(--text)]">
          Booking confirmed
        </h3>
        <p className="mt-2 text-sm text-[var(--text)]/65">
          {court.name} · {format(day, 'PPP')} · {slots.join(', ')}
        </p>
        <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-xs text-[var(--text)]/70">
          <span className="font-extrabold uppercase tracking-widest text-[var(--text)]/45">Pay with </span>
          {paymentMethodLabel(paymentMethod)}
        </p>
        {paymentMethod === 'stadium' && (
          <p className="mt-2 rounded-lg border border-[var(--green)]/25 bg-[var(--green)]/10 px-3 py-2 text-xs text-[var(--text)]/75">
            Pay at the stadium reception before your match. Bring this booking reference (QR) if asked.
          </p>
        )}
        <div className="mt-3 space-y-1 rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-xs text-[var(--text)]/70">
          <p>
            <span className="font-extrabold uppercase tracking-widest text-[var(--text)]/45">Booked by </span>
            {clientFullName.trim()}
          </p>
          <p className="text-[var(--text)]/60">{clientEmail.trim()}</p>
          <p className="text-[var(--text)]/60">{clientPhone.trim()}</p>
        </div>
        <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg2)]">
          <span className="font-mono text-xs text-[var(--text)]/40">QR</span>
          <motion.span
            className="pointer-events-none absolute left-2 right-2 h-0.5 bg-[var(--cyan)]/80"
            initial={{ top: 8 }}
            animate={{ top: [8, 150, 8] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <button
          type="button"
          className="mt-6 w-full rounded-lg border border-[var(--border)] py-2 text-xs font-extrabold uppercase tracking-widest"
          onClick={() => setModal(false)}
          data-cursor-hover
        >
          Close
        </button>
      </Modal>
    </main>
  )
}
