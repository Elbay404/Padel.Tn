import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Badge } from '../components/ui/Badge'
import { SplitHeading } from '../components/animations/SplitHeading'
import { MatchFilter } from '../components/match/MatchFilter'
import { MatchCard } from '../components/match/MatchCard'
import { JoinModal } from '../components/match/JoinModal'
import { CreateGameModal } from '../components/match/CreateGameModal'
import { soloPlayers, type Skill, type SoloMatch } from '../data/players'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  'Drop your filters — skill, vibe, distance.',
  'Scan live games with open slots.',
  'Lock in. Split cost. Show up.',
  'Climb the ladder with every win.',
]

export function FindMatch() {
  const pathRef = useRef<SVGPathElement>(null)
  const [soloCount, setSoloCount] = useState(47)
  const [skill, setSkill] = useState<Skill | 'All'>('All')
  const [times, setTimes] = useState(() => new Set<string>())
  const [indoor, setIndoor] = useState<boolean | null>(null)
  const [distance, setDistance] = useState(12)
  const [gender, setGender] = useState('Any')
  const [age, setAge] = useState<[number, number]>([18, 40])
  const [listKey, setListKey] = useState(0)
  const [join, setJoin] = useState<SoloMatch | null>(null)
  const [createOpen, setCreateOpen] = useState(false)

  useEffect(() => {
    const id = window.setInterval(
      () => {
        setSoloCount((c) => {
          const delta = Math.floor(Math.random() * 7) - 3
          return Math.min(120, Math.max(20, c + delta))
        })
      },
      3000 + Math.random() * 2000,
    )
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const p = pathRef.current
    if (!p) return
    const len = p.getTotalLength()
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    const ctx = gsap.context(() => {
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: p, start: 'top 75%', once: true },
      })
    })
    return () => ctx.revert()
  }, [])

  const filtered = useMemo(() => {
    return soloPlayers.filter((m) => {
      if (skill !== 'All' && m.skill !== skill) return false
      if (indoor === true && m.courtType !== 'Indoor') return false
      if (indoor === false && m.courtType !== 'Outdoor') return false
      if (m.distance > distance) return false
      return true
    })
  }, [skill, indoor, distance])

  const refresh = () => {
    setListKey((k) => k + 1)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="rounded-3xl border border-[var(--orange)]/25 bg-gradient-to-br from-[#120801] to-[var(--bg)] p-8 md:p-12">
        <Badge dotColor="var(--orange)" className="border-[var(--orange)]/40 bg-[#1a0b02]">
          No Team? No Problem.
        </Badge>
        <h1 className="mt-6 font-heading text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold uppercase leading-tight tracking-[0.12em] text-[var(--text)]">
          FIND YOUR{' '}
          <span className="bg-gradient-to-r from-[var(--orange)] to-amber-300 bg-clip-text text-transparent">
            MATCH.
          </span>
        </h1>
        <motion.p className="mt-4 font-body text-lg text-[var(--text)]/70" key={soloCount} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
          <motion.span
            key={soloCount}
            initial={{ color: '#ff6b00' }}
            animate={{ color: 'rgba(239,248,255,0.85)' }}
            className="font-semibold"
          >
            {soloCount}
          </motion.span>{' '}
          solo players looking right now
        </motion.p>
      </div>

      <section className="relative mt-20 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8">
        <svg className="absolute left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 md:block" viewBox="0 0 40 400">
          <path
            ref={pathRef}
            d="M20 0 V400"
            stroke="rgba(255,107,0,0.35)"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
          />
        </svg>
        <div className="space-y-6 md:col-span-3 md:grid md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"
            >
              <p className="font-heading text-5xl font-extrabold text-[var(--text)]/10 transition-colors duration-300 hover:text-[var(--orange)]/70">
                0{i + 1}
              </p>
              <p className="mt-3 text-sm text-[var(--text)]/70">{s}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="mt-20 grid gap-10 lg:grid-cols-[320px_1fr]">
        <MatchFilter
          skill={skill}
          setSkill={setSkill}
          times={times}
          setTimes={setTimes}
          indoor={indoor}
          setIndoor={setIndoor}
          distance={distance}
          setDistance={setDistance}
          gender={gender}
          setGender={setGender}
          age={age}
          setAge={setAge}
          onSearch={refresh}
        />

        <div className="space-y-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            onClick={() => setCreateOpen(true)}
            className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--orange)]/70 bg-[#140802] py-5 text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--orange)]"
            data-cursor-hover
          >
            <motion.span animate={{ rotate: 0 }} whileHover={{ rotate: 90 }} className="text-2xl">
              +
            </motion.span>
            Create your own game
          </motion.button>

          <SplitHeading
            text="Live open games"
            className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]"
          />

          <motion.div layout className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((m, i) => (
                <MatchCard key={`${listKey}-${m.id}`} match={m} index={i} onJoin={setJoin} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <JoinModal open={!!join} onClose={() => setJoin(null)} match={join} />
      <CreateGameModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </main>
  )
}
