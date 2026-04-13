import { motion } from 'framer-motion'
import type { Court } from '../../data/courts'
import { CourtCard } from './CourtCard'

export function CourtGrid({ items }: { items: Court[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <CourtCard court={c} layoutId={`court-${c.id}`} />
        </motion.div>
      ))}
    </div>
  )
}
