import { useMemo, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { SplitHeading } from '../components/animations/SplitHeading'
import { CourtCard } from '../components/courts/CourtCard'
import { courts } from '../data/courts'

type Filter = 'all' | 'indoor' | 'outdoor' | 'available'

const filters: { id: Filter; label: string }[] = [
  { id: 'indoor', label: 'Indoor' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'available', label: 'Available' },
  { id: 'all', label: 'All' },
]

export function Courts() {
  const [f, setF] = useState<Filter>('all')

  const list = useMemo(() => {
    return courts.filter((c) => {
      if (f === 'indoor') return c.indoor
      if (f === 'outdoor') return !c.indoor
      if (f === 'available') return c.available
      return true
    })
  }, [f])

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 md:px-8 md:pt-32">
      <SplitHeading
        text="Select your battlefield"
        className="font-heading text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]"
      />
      <p className="mt-3 max-w-2xl text-[var(--text)]/65">
        Twelve premium courts. Filter, hover, and dive into booking.
      </p>

      <div className="relative mt-10 flex flex-wrap gap-3 border-b border-[var(--border)] pb-4">
        {filters.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setF(x.id)}
            data-cursor-hover
            className={`relative rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-[0.25em] ${
              f === x.id ? 'text-white' : 'text-[var(--text)]/60'
            }`}
          >
            {f === x.id && (
              <motion.span
                layoutId="court-filter"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] shadow-[0_0_24px_rgba(0,102,255,0.35)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            {x.label}
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((c) => (
              <motion.div
                key={c.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              >
                <CourtCard court={c} layoutId={`court-page-${c.id}`} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </main>
  )
}
