import { motion } from 'framer-motion'
import type { SoloMatch } from '../../data/players'
import { PlayerAvatar } from './PlayerAvatar'
import { SlotTracker } from './SlotTracker'

export function MatchCard({
  match,
  index,
  onJoin,
}: {
  match: SoloMatch
  index: number
  onJoin: (m: SoloMatch) => void
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      whileHover={{ x: 6, boxShadow: '0 16px 40px rgba(255,107,0,0.12)' }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"
      onClick={() => onJoin(match)}
      data-cursor-hover
    >
      <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-[var(--orange)] transition-transform duration-300 group-hover:scale-y-100" />
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <PlayerAvatar initials={match.initials} skill={match.skill} status={match.status} />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-[var(--text)]">
                {match.name}
              </h3>
              {match.featured && (
                <span className="hot-badge rounded-full bg-[var(--orange)]/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--orange)]">
                  🔥 Hot Game
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[var(--text)]/50">
              {match.skill} · {match.distance} km · {match.courtType}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {match.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text)]/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="rounded-lg border border-[var(--orange)] px-3 py-2 text-xs font-extrabold uppercase tracking-widest text-[var(--orange)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--bg)]"
          onClick={(e) => {
            e.stopPropagation()
            onJoin(match)
          }}
          data-cursor-hover
        >
          Join +
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <SlotTracker slots={match.slots} filled={match.filled} />
        <div className="text-right text-xs font-semibold uppercase tracking-widest text-[var(--text)]/60">
          <div>{match.time}</div>
          <div className="text-[var(--cyan)]">{match.court}</div>
          <div className="text-[var(--text)]">{match.duration}</div>
        </div>
      </div>
    </motion.article>
  )
}
