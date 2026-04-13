import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Court } from '../../data/courts'
import { useCardTilt } from '../../hooks/useCardTilt'
import { CourtMiniMap } from './CourtMiniMap'

gsap.registerPlugin(ScrollTrigger)

export function CourtCard({ court, layoutId }: { court: Court; layoutId?: string }) {
  const barRef = useRef<HTMLDivElement>(null)
  const tilt = useCardTilt(10)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { width: '0%' },
        {
          width: `${court.bookingPercent}%`,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [court.bookingPercent])

  return (
    <motion.div layoutId={layoutId} layout className="h-full">
      <div
        ref={tilt.ref}
        style={tilt.style}
        onMouseMove={tilt.onMove}
        onMouseLeave={tilt.onLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-shadow duration-300 hover:border-[var(--blue)] hover:shadow-[0_20px_60px_rgba(0,102,255,0.2)]"
      >
        <div className="relative h-36 bg-gradient-to-br from-[var(--blue)]/25 to-[var(--bg)] p-4">
          <CourtMiniMap className="h-full opacity-90" viewBox="0 0 200 120" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--green)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--green)] shadow-[0_0_10px_var(--green)]" />
            {court.available ? 'Open' : 'Full'}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.15em] text-[var(--text)]">
                {court.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text)]/60">
                {court.type} · {court.surface}
              </p>
            </div>
            <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--cyan)]">
              {court.price} TND
            </span>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text)]/50">
              <span>Booking load</span>
              <span>{court.bookingPercent}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg2)]">
              <div
                ref={barRef}
                className="h-full rounded-full bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)]"
                style={{ width: 0 }}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {court.amenities.slice(0, 3).map((a) => (
              <span
                key={a}
                className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text)]/70"
              >
                {a}
              </span>
            ))}
          </div>

          <div className="mt-auto translate-y-4 pt-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Link
              to={`/book/${court.id}`}
              data-cursor-hover
              className="block w-full rounded-lg bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] py-3 text-center font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-white shadow-[0_0_24px_rgba(0,102,255,0.35)]"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
