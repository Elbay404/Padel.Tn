import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { usePreferencesStore } from '../../store/usePreferencesStore'

function Toggle({
  on,
  onToggle,
  label,
  hint,
}: {
  on: boolean
  onToggle: () => void
  label: string
  hint: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2.5 text-left transition-colors hover:border-[var(--text)]/20"
      data-cursor-hover
    >
      <span>
        <span className="block font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--text)]">
          {label}
        </span>
        <span className="mt-0.5 block text-[10px] text-[var(--text)]/45">{hint}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          on ? 'bg-[var(--cyan)]' : 'bg-[var(--border)]'
        }`}
      >
        <motion.span
          className="absolute top-1 h-4 w-4 rounded-full bg-[var(--bg)] shadow-md"
          animate={{ left: on ? 22 : 4 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          style={{ top: 4 }}
        />
      </span>
    </button>
  )
}

export function PreferencesMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const reducedMotion = usePreferencesStore((s) => s.reducedMotion)
  const compactLayout = usePreferencesStore((s) => s.compactLayout)
  const heroAtmosphere = usePreferencesStore((s) => s.heroAtmosphere)
  const stadiumConstellation = usePreferencesStore((s) => s.stadiumConstellation)
  const setReducedMotion = usePreferencesStore((s) => s.setReducedMotion)
  const setCompactLayout = usePreferencesStore((s) => s.setCompactLayout)
  const setHeroAtmosphere = usePreferencesStore((s) => s.setHeroAtmosphere)
  const setStadiumConstellation = usePreferencesStore((s) => s.setStadiumConstellation)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg2)] text-[var(--cyan)] transition-colors hover:border-[var(--cyan)]/50 hover:bg-[var(--card)]"
        title="Site options"
        data-cursor-hover
      >
        <span className="text-lg leading-none">⚙</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-12 z-[8500] w-[min(92vw,300px)] rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <p className="font-heading text-[9px] font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]">
              Arena options
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-[var(--text)]/50">
              Tune motion and layout. Saved on this device.
            </p>

            <div className="mt-4 space-y-2">
              <Toggle
                on={reducedMotion}
                onToggle={() => setReducedMotion(!reducedMotion)}
                label="Reduced motion"
                hint="Minimal animations site-wide"
              />
              <Toggle
                on={compactLayout}
                onToggle={() => setCompactLayout(!compactLayout)}
                label="Compact layout"
                hint="Tighter spacing on pages"
              />
              <Toggle
                on={heroAtmosphere}
                onToggle={() => setHeroAtmosphere(!heroAtmosphere)}
                label="Hero atmosphere"
                hint="Lights, ball trail, parallax"
              />
              <Toggle
                on={stadiumConstellation}
                onToggle={() => setStadiumConstellation(!stadiumConstellation)}
                label="Stadium lights"
                hint="Arc of crowd bokeh in hero"
              />
            </div>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-lg border border-[var(--border)] py-2 text-center font-heading text-[9px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/70 hover:border-[var(--blue)] hover:text-[var(--cyan)]"
              data-cursor-hover
            >
              Feedback & help
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
