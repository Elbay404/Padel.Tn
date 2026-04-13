import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Badge } from '../components/ui/Badge'
import { HeroStadiumPadel } from '../components/home/HeroStadiumPadel'
import { CourtGrid } from '../components/courts/CourtGrid'
import { RacketClash } from '../components/animations/RacketClash'
import { SplitHeading } from '../components/animations/SplitHeading'
import { StatCounter } from '../components/home/StatCounter'
import { courts } from '../data/courts'
import { useMagneticButton } from '../hooks/useMagneticButton'
import { usePreferencesStore } from '../store/usePreferencesStore'

gsap.registerPlugin(ScrollTrigger)

const words = ['DOMINATE', 'THE', 'COURT.']

const features = [
  { n: '01', t: 'Smart booking', d: 'Live availability, instant confirmations, QR check-in.' },
  { n: '02', t: 'Solo matchmaking', d: 'Fill empty slots with players at your level.' },
  { n: '03', t: 'Pro venues', d: 'Climate-controlled indoor and premium outdoor surfaces.' },
  { n: '04', t: 'Member perks', d: 'Priority slots, leagues, and coaching add-ons.' },
]

export function Home() {
  const cardsRef = useRef<HTMLDivElement>(null)
  const mag1 = useMagneticButton()
  const mag2 = useMagneticButton()
  const compactLayout = usePreferencesStore((s) => s.compactLayout)

  useEffect(() => {
    const root = cardsRef.current
    if (!root) return
    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll('.feature-card')
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <main>
      <section
        className={`home-hero relative flex min-h-screen flex-col px-4 pb-16 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${
          compactLayout ? '' : 'pt-28 lg:pt-32'
        }`}
      >
        <div className="max-w-2xl flex-1">
          <Badge className="mb-6">Tunisia&apos;s #1 Padel Platform</Badge>

          <h1 className="font-heading text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold uppercase leading-[1.05] tracking-[0.08em]">
            {words.map((w, i) => (
              <motion.span
                key={w}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={`mr-3 inline-block glitch-text ${
                  w === 'COURT.'
                    ? 'bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] bg-clip-text text-transparent'
                    : w === 'DOMINATE'
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text)]/80'
                }`}
              >
                {w}{' '}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 max-w-xl font-body text-lg text-[var(--text)]/70"
          >
            Book elite courts in seconds. Find a match when your squad ghosts you. This is ARENA TN.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.55 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <div
              ref={mag1.ref}
              style={{ transform: `translate(${mag1.offset.x}px,${mag1.offset.y}px)` }}
              onMouseMove={mag1.onMove}
              onMouseLeave={mag1.onLeave}
            >
              <Link
                to="/courts"
                data-cursor-hover
                className="inline-flex rounded-lg border border-[var(--blue)] px-8 py-3 font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--text)] transition-colors hover:bg-[var(--blue)]"
              >
                Book Court
              </Link>
            </div>
            <div
              ref={mag2.ref}
              style={{ transform: `translate(${mag2.offset.x}px,${mag2.offset.y}px)` }}
              onMouseMove={mag2.onMove}
              onMouseLeave={mag2.onLeave}
            >
              <Link
                to="/find-match"
                data-cursor-hover
                className="inline-flex rounded-lg border border-[var(--orange)] px-8 py-3 font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--orange)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--bg)]"
              >
                ⚡ Find a Match
              </Link>
            </div>
          </motion.div>

          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6">
            <StatCounter value={12} label="Courts" />
            <StatCounter value={500} suffix="+" label="Members" />
            <StatCounter value={18} suffix="h/Day" label="Open hours" />
          </div>
        </div>

        <div className="mt-12 w-full flex-1 lg:mt-0 lg:max-w-xl">
          <HeroStadiumPadel />
        </div>
      </section>

      <section className="marquee-track border-y border-[var(--border)] bg-[var(--bg2)] py-4">
        <div className="marquee-row gap-10 whitespace-nowrap text-sm font-heading font-extrabold uppercase tracking-[0.4em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {['PADEL', 'RESERVE', 'WIN', 'PLAY', 'ARENA TN', 'SMASH'].map((t) => (
                <span
                  key={t + i}
                  className={t === 'ARENA TN' ? 'text-[var(--blue)]' : 'text-[var(--text)]/35'}
                >
                  {t} •
                </span>
              ))}
            </span>
          ))}
        </div>
        <div className="marquee-row-reverse mt-3 gap-10 whitespace-nowrap text-sm font-heading font-extrabold uppercase tracking-[0.4em]">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {['BOOK NOW', 'FIND A MATCH', 'SOLO PLAYER', 'COMPETE'].map((t) => (
                <span
                  key={t + i}
                  className={i % 2 === 0 ? 'text-[var(--cyan)]/80' : 'text-[var(--text)]/35'}
                >
                  {t} •
                </span>
              ))}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <SplitHeading
          text="Courts engineered for speed"
          className="font-heading text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]"
        />
        <p className="mt-4 max-w-2xl font-body text-lg text-[var(--text)]/65">
          Every surface calibrated, every light tuned. Tap a card and lock your session.
        </p>
        <div className="mt-12">
          <CourtGrid items={courts.slice(0, 6)} />
        </div>
      </section>

      <section ref={cardsRef} className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <SplitHeading
          text="Built for competitors"
          className="font-heading text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((f) => (
            <motion.div
              key={f.n}
              whileHover={{ y: -6 }}
              className="feature-card group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <span className="pointer-events-none absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] transition-transform duration-500 group-hover:scale-x-100" />
              <p className="font-heading text-5xl font-extrabold text-[var(--text)]/10 transition-colors duration-300 group-hover:text-[var(--blue)]/55">
                {f.n}
              </p>
              <h3 className="mt-4 font-heading text-lg font-extrabold uppercase tracking-[0.18em] text-[var(--text)]">
                {f.t}
              </h3>
              <p className="mt-2 text-sm text-[var(--text)]/65">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <RacketClash />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#020b18] to-[#041830] py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,102,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            animation: 'marquee-l 18s linear infinite',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center md:px-8">
          <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-extrabold uppercase tracking-[0.14em]">
            <span className="bg-gradient-to-r from-[var(--blue)] via-[var(--cyan)] to-[var(--text)] bg-clip-text text-transparent">
              READY TO PLAY?
            </span>
          </h2>
          <p className="mt-4 text-[var(--text)]/65">
            Join the fastest-growing padel network in Tunisia.
          </p>
          <Link
            to="/courts"
            data-cursor-hover
            className="cta-pulse relative mt-10 inline-flex rounded-xl bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] px-10 py-4 font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-white shadow-[0_0_40px_rgba(0,102,255,0.45)]"
          >
            Start booking
          </Link>
        </div>
      </section>
    </main>
  )
}
