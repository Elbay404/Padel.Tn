import { motion } from 'framer-motion'
import type { PaymentMethod } from '../../store/useStore'

const OPTIONS: {
  id: PaymentMethod
  title: string
  desc: string
  icon: string
}[] = [
  {
    id: 'card',
    title: 'Card',
    desc: 'Visa, Mastercard, CIB',
    icon: '💳',
  },
  {
    id: 'wallet',
    title: 'Mobile wallet',
    desc: 'D17, local wallets',
    icon: '📱',
  },
  {
    id: 'stadium',
    title: 'Pay at stadium',
    desc: 'Desk before play — cash or card (POS)',
    icon: '🏟️',
  },
  {
    id: 'bank',
    title: 'Bank transfer',
    desc: 'RIB — confirmation by email',
    icon: '🏦',
  },
]

export function PaymentMethodPicker({
  value,
  onChange,
}: {
  value: PaymentMethod
  onChange: (m: PaymentMethod) => void
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {OPTIONS.map((o) => {
        const active = value === o.id
        return (
          <motion.button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover
            className={`relative flex items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
              active
                ? 'border-[var(--cyan)] bg-[var(--blue)]/15 shadow-[0_0_20px_rgba(0,200,255,0.15)]'
                : 'border-[var(--border)] bg-[var(--bg2)] hover:border-[var(--text)]/20'
            }`}
          >
            {active && (
              <motion.span
                layoutId="pay-indicator"
                className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-[var(--blue)]/20 to-transparent"
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              />
            )}
            <span className="text-xl" aria-hidden>
              {o.icon}
            </span>
            <span>
              <span className="block font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--text)]">
                {o.title}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[var(--text)]/50">{o.desc}</span>
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

export function paymentMethodLabel(m: PaymentMethod): string {
  const o = OPTIONS.find((x) => x.id === m)
  return o?.title ?? m
}
