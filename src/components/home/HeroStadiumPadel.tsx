import { useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useSpring } from 'framer-motion'
import { usePreferencesStore } from '../../store/usePreferencesStore'

const VB = { w: 560, h: 480 }

function quadBez(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  t: number,
) {
  const u = 1 - t
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  }
}

/** Parallel bowl curve (seating tier) — y-offset from main rim */
function tierCurve(dy: number, lift: number) {
  const y0 = VB.h * 0.56 - dy
  const y1 = 24 + lift
  const y2 = VB.h * 0.56 - dy
  return `M 0 ${y0} Q ${VB.w / 2} ${y1} ${VB.w} ${y2}`
}

function useConstellationPoints() {
  return useMemo(() => {
    const pts: { x: number; y: number; r: number; o: number }[] = []
    let seed = 90211
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let i = 0; i < 52; i++) {
      const t = rnd() * 0.9 + 0.05
      const { x, y } = quadBez(
        { x: 22, y: 226 },
        { x: VB.w / 2, y: 30 },
        { x: VB.w - 22, y: 226 },
        t,
      )
      pts.push({
        x: x + (rnd() - 0.5) * 16,
        y: y + (rnd() - 0.5) * 12,
        r: 0.35 + rnd() * 1.35,
        o: 0.1 + rnd() * 0.42,
      })
    }
    return pts
  }, [])
}

/** Broadcast-style stadium: tiered stands, vivid padel court, neon rackets, optional constellation */
export function HeroStadiumPadel() {
  const uid = useId().replace(/:/g, '')
  const wrap = useRef<HTMLDivElement>(null)
  const mx = useSpring(0, { stiffness: 38, damping: 28, mass: 0.6 })
  const my = useSpring(0, { stiffness: 38, damping: 28, mass: 0.6 })
  const [arenaOpen, setArenaOpen] = useState(false)

  const reducedMotion = usePreferencesStore((s) => s.reducedMotion)
  const heroAtmosphere = usePreferencesStore((s) => s.heroAtmosphere)
  const stadiumConstellation = usePreferencesStore((s) => s.stadiumConstellation)

  const motionOff = reducedMotion || !heroAtmosphere
  const constellation = useConstellationPoints()

  const tiers = useMemo(() => Array.from({ length: 9 }, (_, i) => i), [])

  const onMove = (e: React.MouseEvent) => {
    if (motionOff) return
    const el = wrap.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width - 0.5) * 2
    const py = ((e.clientY - r.top) / r.height - 0.5) * 2
    mx.set(px * 7)
    my.set(py * 5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const ids = {
    sky: `hs-sky-${uid}`,
    stand: `hs-stand-${uid}`,
    spotL: `hs-sl-${uid}`,
    spotR: `hs-sr-${uid}`,
    court: `hs-court-${uid}`,
    courtGlass: `hs-cg-${uid}`,
    courtShine: `hs-cs-${uid}`,
    net: `hs-net-${uid}`,
    netMesh: `hs-nm-${uid}`,
    ball: `hs-ball-${uid}`,
    ballGlow: `hs-bg-${uid}`,
    player: `hs-pl-${uid}`,
    rim: `hs-rim-${uid}`,
    vignette: `hs-vig-${uid}`,
    racketFace: `hs-rf-${uid}`,
    racketMetal: `hs-rm-${uid}`,
    standWash: `hs-sw-${uid}`,
    neonRacket: `hs-neon-${uid}`,
  }

  return (
    <div
      ref={wrap}
      className="relative mx-auto w-full max-w-[560px] select-none"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="pointer-events-auto absolute right-0 top-0 z-20 flex flex-col items-end gap-2">
        <motion.button
          type="button"
          layout
          onClick={() => setArenaOpen(true)}
          className="group flex items-center gap-2 rounded-xl border border-[var(--cyan)]/35 bg-[var(--card)]/92 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45),0_0_24px_rgba(0,200,255,0.12)] backdrop-blur-md transition-colors hover:border-[var(--cyan)]/60"
          data-cursor-hover
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative flex h-2 w-2">
            {!motionOff && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-35" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--green)] shadow-[0_0_12px_var(--green)]" />
          </span>
          <span className="font-heading text-[9px] font-extrabold uppercase tracking-[0.32em] text-[var(--text)]">
            Live
          </span>
          <span className="h-3 w-px bg-[var(--border)]" />
          <span className="font-body text-[10px] font-semibold tracking-wide text-[var(--text)]/60 group-hover:text-[var(--cyan)]">
            Arena feed
          </span>
        </motion.button>
        <p className="pr-1 font-body text-[9px] text-[var(--text)]/35">Tap for roadmap</p>
      </div>

      <AnimatePresence>
        {arenaOpen && (
          <motion.div
            className="fixed inset-0 z-[9500] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setArenaOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="arena-feed-title"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_32px_100px_rgba(0,0,0,0.6)]"
              onClick={(e) => e.stopPropagation()}
            >
              <p
                id="arena-feed-title"
                className="font-heading text-[10px] font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]"
              >
                Multi-cam arena
              </p>
              <p className="mt-3 font-body text-sm leading-relaxed text-[var(--text)]/75">
                Live multi-angle court streams, instant replays, and crowd audio are on the roadmap. For now,
                book a court and feel the energy on-site.
              </p>
              <button
                type="button"
                onClick={() => setArenaOpen(false)}
                className="mt-5 w-full rounded-lg border border-[var(--blue)] py-2.5 font-heading text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--text)] hover:bg-[var(--blue)]/20"
                data-cursor-hover
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-[20px] bg-gradient-to-br from-[var(--border)] via-[#0a2545] to-[var(--cyan)]/35 p-[1px] shadow-[0_24px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <motion.div
          style={{ x: motionOff ? 0 : mx, y: motionOff ? 0 : my }}
          className="will-change-transform rounded-[19px] bg-[#010a14]"
        >
          <motion.svg
            viewBox={`0 0 ${VB.w} ${VB.h}`}
            className="h-auto w-full overflow-hidden rounded-[19px]"
            role="img"
            aria-label="Indoor padel stadium with tiered stands, four athletes and a rally on a glass court"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <filter id={ids.neonRacket} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b" />
                <feFlood floodColor="#00c8ff" floodOpacity="0.55" result="c" />
                <feComposite in="c" in2="b" operator="in" result="g" />
                <feMerge>
                  <feMergeNode in="g" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id={ids.sky} x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#030d1a" />
                <stop offset="50%" stopColor="#061222" />
                <stop offset="100%" stopColor="#020810" />
              </linearGradient>
              <linearGradient id={ids.stand} x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#0c223c" />
                <stop offset="65%" stopColor="#050e18" />
                <stop offset="100%" stopColor="#02060a" />
              </linearGradient>
              <linearGradient id={ids.standWash} x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="rgba(40,120,200,0.16)" />
                <stop offset="45%" stopColor="rgba(0,80,160,0.08)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </linearGradient>
              <radialGradient id={ids.spotL} cx="22%" cy="-5%" r="58%">
                <stop offset="0%" stopColor="rgba(255,252,240,0.3)" />
                <stop offset="55%" stopColor="rgba(0,102,255,0.08)" />
                <stop offset="100%" stopColor="rgba(0,102,255,0)" />
              </radialGradient>
              <radialGradient id={ids.spotR} cx="78%" cy="-5%" r="58%">
                <stop offset="0%" stopColor="rgba(220,255,255,0.26)" />
                <stop offset="55%" stopColor="rgba(0,220,255,0.08)" />
                <stop offset="100%" stopColor="rgba(0,220,255,0)" />
              </radialGradient>
              <linearGradient id={ids.court} x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#2ad4b4" />
                <stop offset="38%" stopColor="#169b7a" />
                <stop offset="100%" stopColor="#064238" />
              </linearGradient>
              <linearGradient id={ids.courtGlass} x1="0.5" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(0,240,220,0.14)" />
                <stop offset="50%" stopColor="rgba(0,102,255,0.05)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.14)" />
              </linearGradient>
              <linearGradient id={ids.courtShine} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                <stop offset="40%" stopColor="rgba(255,255,255,0.04)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <linearGradient id={ids.net} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="48%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="52%" stopColor="rgba(255,255,255,0.28)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <pattern id={ids.netMesh} width="5" height="5" patternUnits="userSpaceOnUse">
                <line x1="2.5" y1="0" x2="2.5" y2="5" stroke="rgba(255,255,255,0.08)" strokeWidth="0.55" />
              </pattern>
              <radialGradient id={ids.ball} cx="32%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#fffef8" />
                <stop offset="40%" stopColor="#f2e6a8" />
                <stop offset="100%" stopColor="#b89440" />
              </radialGradient>
              <radialGradient id={ids.ballGlow} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,240,120,0.55)" />
                <stop offset="100%" stopColor="rgba(255,200,80,0)" />
              </radialGradient>
              <linearGradient id={ids.player} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#162536" />
                <stop offset="55%" stopColor="#0c1522" />
                <stop offset="100%" stopColor="#060a12" />
              </linearGradient>
              <linearGradient id={ids.rim} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(0,230,255,0.35)" />
                <stop offset="100%" stopColor="rgba(0,102,255,0)" />
              </linearGradient>
              <radialGradient id={ids.racketFace} cx="42%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#152a42" />
                <stop offset="70%" stopColor="#070d18" />
                <stop offset="100%" stopColor="#030810" />
              </radialGradient>
              <linearGradient id={ids.racketMetal} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a4560" />
                <stop offset="100%" stopColor="#0c141f" />
              </linearGradient>
              <radialGradient id={ids.vignette} cx="50%" cy="48%" r="78%">
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="72%" stopColor="rgba(0,0,0,0.38)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.72)" />
              </radialGradient>
            </defs>

            <rect width={VB.w} height={VB.h} fill={`url(#${ids.sky})`} />

            <ellipse cx="96" cy="78" rx="130" ry="108" fill={`url(#${ids.spotL})`} opacity={0.65} />
            <ellipse cx="464" cy="78" rx="130" ry="108" fill={`url(#${ids.spotR})`} opacity={0.62} />

            <path
              d={`M 0 ${VB.h * 0.56} Q ${VB.w / 2} 24 ${VB.w} ${VB.h * 0.56} L ${VB.w} 0 L 0 0 Z`}
              fill={`url(#${ids.stand})`}
              opacity={0.96}
            />
            <path
              d={`M 0 ${VB.h * 0.56} Q ${VB.w / 2} 24 ${VB.w} ${VB.h * 0.56}`}
              fill="none"
              stroke="rgba(0,220,255,0.18)"
              strokeWidth="1.25"
            />

            <motion.rect
              x="0"
              y="0"
              width={VB.w}
              height={248}
              fill={`url(#${ids.standWash})`}
              animate={
                motionOff
                  ? { opacity: 0.72 }
                  : { opacity: [0.55, 0.88, 0.55], transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' } }
              }
            />

            {stadiumConstellation && (
              <g style={{ pointerEvents: 'none' }}>
                {constellation.map((p, i) => (
                  <motion.circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={p.r}
                    fill="rgba(0,210,255,0.85)"
                    initial={{ opacity: p.o }}
                    animate={
                      motionOff
                        ? { opacity: p.o * 0.85 }
                        : {
                            opacity: [p.o * 0.45, p.o, p.o * 0.45],
                            transition: {
                              duration: 3.2 + (i % 5) * 0.35,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: (i % 11) * 0.08,
                            },
                          }
                    }
                  />
                ))}
              </g>
            )}

            <g fill="none" strokeLinecap="round">
              {tiers.map((i) => (
                <motion.path
                  key={i}
                  d={tierCurve(i * 5.2, i * 0.35)}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth={Math.max(0.4, 1.1 - i * 0.08)}
                  animate={
                    motionOff
                      ? { opacity: 0.42 + i * 0.03 }
                      : {
                          opacity: [0.32 + i * 0.04, 0.62 + i * 0.02, 0.32 + i * 0.04],
                        }
                  }
                  transition={
                    motionOff
                      ? { duration: 0 }
                      : {
                          duration: 7 + i * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.15,
                        }
                  }
                />
              ))}
            </g>

            <g opacity={0.1} stroke="rgba(255,255,255,0.55)" strokeWidth="0.5">
              {[0.12, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82].map((t) => {
                const { x, y } = quadBez(
                  { x: 28, y: 232 },
                  { x: VB.w / 2, y: 42 },
                  { x: VB.w - 28, y: 232 },
                  t,
                )
                return <line key={t} x1={x - 16} y1={y - 4} x2={x + 16} y2={y - 4} />
              })}
            </g>

            <motion.g
              transform={`translate(${VB.w / 2}, 102)`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.32, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.g
                animate={motionOff ? { rotate: 0 } : { rotate: [-1, 1, -1] }}
                transition={motionOff ? { duration: 0 } : { duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '0px 0px' }}
              >
                <g transform="translate(-40, 6) rotate(-48)" filter={`url(#${ids.neonRacket})`}>
                  <PadelRacketMonument gradFace={ids.racketFace} gradMetal={ids.racketMetal} />
                </g>
                <g transform="translate(40, 6) rotate(48)" filter={`url(#${ids.neonRacket})`}>
                  <PadelRacketMonument gradFace={ids.racketFace} gradMetal={ids.racketMetal} />
                </g>
              </motion.g>
              <ellipse cx="0" cy="12" rx="34" ry="7" fill="rgba(0,0,0,0.4)" opacity={0.5} />
            </motion.g>

            <motion.g
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <polygon
                points="124,418 436,418 368,228 192,228"
                fill={`url(#${ids.court})`}
                stroke="rgba(0,230,200,0.28)"
                strokeWidth="0.9"
              />
              <polygon points="124,418 436,418 368,228 192,228" fill={`url(#${ids.courtGlass})`} />
              <polygon points="192,228 368,228 356,222 204,222" fill="rgba(0,0,0,0.32)" />
              <polygon
                points="124,418 436,418 368,228 192,228"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.1"
              />
              <polygon points="200,230 340,230 400,410 150,410" fill={`url(#${ids.courtShine})`} />
              <motion.polygon
                points="210,235 285,235 320,400 175,400"
                fill="white"
                animate={
                  motionOff
                    ? { opacity: 0.05 }
                    : { opacity: [0.03, 0.09, 0.03], transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }
                }
              />

              <line
                x1="280"
                y1="228"
                x2="280"
                y2="418"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.35"
              />
              <line
                x1="192"
                y1="228"
                x2="368"
                y2="228"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="0.85"
              />
              <line
                x1="192"
                y1="318"
                x2="368"
                y2="318"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.8"
              />
              <ellipse
                cx="280"
                cy="278"
                rx="42"
                ry="24"
                fill="none"
                stroke="rgba(255,255,255,0.26)"
                strokeWidth="0.9"
              />
              <line
                x1="148"
                y1="352"
                x2="412"
                y2="352"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.7"
              />
            </motion.g>

            <rect x="272" y="218" width="4" height="14" fill="#151f2e" rx="1" />
            <rect x="284" y="218" width="4" height="14" fill="#151f2e" rx="1" />
            <rect x="258" y="228" width="44" height="196" fill={`url(#${ids.netMesh})`} opacity={0.75} />
            <rect x="258" y="228" width="44" height="196" fill={`url(#${ids.net})`} opacity={0.5} />
            <line
              x1="280"
              y1="226"
              x2="280"
              y2="424"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="1"
            />
            <rect x="266" y="224" width="28" height="3" fill="rgba(255,255,255,0.52)" rx="0.5" />

            <PlayerAthlete
              x={168}
              y={332}
              flip={false}
              delay={0}
              gradId={ids.player}
              rimId={ids.rim}
              gradFace={ids.racketFace}
              gradMetal={ids.racketMetal}
              neonFilter={`url(#${ids.neonRacket})`}
              motionOff={motionOff}
            />
            <PlayerAthlete
              x={392}
              y={332}
              flip
              delay={0.12}
              gradId={ids.player}
              rimId={ids.rim}
              gradFace={ids.racketFace}
              gradMetal={ids.racketMetal}
              neonFilter={`url(#${ids.neonRacket})`}
              motionOff={motionOff}
            />
            <PlayerAthlete
              x={212}
              y={252}
              flip={false}
              delay={0.24}
              gradId={ids.player}
              rimId={ids.rim}
              gradFace={ids.racketFace}
              gradMetal={ids.racketMetal}
              neonFilter={`url(#${ids.neonRacket})`}
              motionOff={motionOff}
            />
            <PlayerAthlete
              x={348}
              y={252}
              flip
              delay={0.36}
              gradId={ids.player}
              rimId={ids.rim}
              gradFace={ids.racketFace}
              gradMetal={ids.racketMetal}
              neonFilter={`url(#${ids.neonRacket})`}
              motionOff={motionOff}
            />

            <motion.circle
              r="22"
              cx={motionOff ? 280 : 212}
              cy={motionOff ? 248 : 252}
              fill={`url(#${ids.ballGlow})`}
              animate={
                motionOff
                  ? { opacity: 0.42 }
                  : {
                      cx: [212, 280, 348, 392, 168, 212],
                      cy: [252, 236, 252, 332, 332, 252],
                      opacity: [0.35, 0.58, 0.4, 0.52, 0.45, 0.35],
                      transition: { duration: 5.5, repeat: Infinity, ease: [0.37, 0, 0.63, 1] },
                    }
              }
            />
            <motion.circle
              r="8"
              cx={motionOff ? 280 : 212}
              cy={motionOff ? 248 : 252}
              fill={`url(#${ids.ball})`}
              stroke="rgba(160,130,70,0.5)"
              strokeWidth="0.65"
              animate={
                motionOff
                  ? {}
                  : {
                      cx: [212, 280, 348, 392, 168, 212],
                      cy: [252, 236, 252, 332, 332, 252],
                      transition: { duration: 5.5, repeat: Infinity, ease: [0.37, 0, 0.63, 1] },
                    }
              }
            />

            <rect width={VB.w} height={VB.h} fill={`url(#${ids.vignette})`} style={{ pointerEvents: 'none' }} />
          </motion.svg>
        </motion.div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-1 text-center">
        <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.38em] text-[var(--text)]/35">
          Pro venue visualization
        </p>
        <p className="font-body text-sm font-medium tracking-wide text-[var(--text)]/55">
          Neon bowl · vivid turf · doubles rally
        </p>
      </div>
    </div>
  )
}

function PadelRacketMonument({ gradFace, gradMetal }: { gradFace: string; gradMetal: string }) {
  return (
    <g>
      <rect
        x="-5.5"
        y="4"
        width="11"
        height="46"
        rx="3"
        fill={`url(#${gradMetal})`}
        stroke="rgba(0,220,255,0.35)"
        strokeWidth="0.65"
      />
      <path d="M -8 6 L -5 -6 L 5 -6 L 8 6 Z" fill="#0a1422" opacity={0.95} />
      <ellipse
        cx="0"
        cy="-30"
        rx="22"
        ry="26"
        fill={`url(#${gradFace})`}
        stroke="rgba(0,230,255,0.75)"
        strokeWidth="1.35"
        transform="rotate(-5)"
      />
      <ellipse
        cx="0"
        cy="-30"
        rx="14"
        ry="17"
        fill="#030910"
        opacity={0.9}
        transform="rotate(-5)"
      />
      <g opacity={0.24} stroke="#a8e8ff" strokeWidth="0.5" transform="rotate(-5 0 -30)">
        {[-14, -9, -4, 1, 6, 11].map((dx) => (
          <line key={`v${dx}`} x1={dx} y1="-52" x2={dx} y2="-8" />
        ))}
        {[-18, -13, -8, -3, 2, 7, 12, 17].map((dy) => (
          <line key={`h${dy}`} x1="-20" y1={-30 + dy} x2="20" y2={-30 + dy} />
        ))}
      </g>
    </g>
  )
}

function PadelRacketInHand({
  gradFace,
  gradMetal,
  neonFilter,
}: {
  gradFace: string
  gradMetal: string
  neonFilter: string
}) {
  return (
    <g filter={neonFilter}>
      <line
        x1="0"
        y1="0"
        x2="5"
        y2="26"
        stroke={`url(#${gradMetal})`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <line x1="0" y1="0" x2="5" y2="26" stroke="#0a121c" strokeWidth="2.8" strokeLinecap="round" opacity={0.5} />
      <path
        d="M 4 22 Q 9 9 23 -20 L 27 -24"
        stroke="#151f2e"
        strokeWidth="2.9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="34"
        cy="-46"
        rx="19"
        ry="21"
        transform="rotate(-21 34 -46)"
        fill={`url(#${gradFace})`}
        stroke="rgba(0,230,255,0.65)"
        strokeWidth="1.2"
      />
      <ellipse
        cx="34"
        cy="-46"
        rx="12"
        ry="14"
        transform="rotate(-21 34 -46)"
        fill="#030910"
        opacity={0.92}
      />
      <g opacity={0.22} stroke="#a0e8ff" strokeWidth="0.45" transform="rotate(-21 34 -46)">
        {[-14, -8, -2, 4, 10].map((dx) => (
          <line key={`v${dx}`} x1={34 + dx * 0.85} y1="-62" x2={34 + dx * 0.85} y2="-30" />
        ))}
        {[-15, -10, -5, 0, 5, 10].map((dy) => (
          <line key={`h${dy}`} x1="16" y1={-46 + dy} x2="52" y2={-46 + dy} />
        ))}
      </g>
    </g>
  )
}

function PlayerAthlete({
  x,
  y,
  flip,
  delay,
  gradId,
  rimId,
  gradFace,
  gradMetal,
  neonFilter,
  motionOff,
}: {
  x: number
  y: number
  flip?: boolean
  delay: number
  gradId: string
  rimId: string
  gradFace: string
  gradMetal: string
  neonFilter: string
  motionOff: boolean
}) {
  const s = flip ? -1 : 1
  return (
    <g transform={`translate(${x}, ${y}) scale(${s}, 1)`}>
      <ellipse cx="0" cy="24" rx="16" ry="4.5" fill="rgba(0,0,0,0.5)" opacity={0.55} />
      <motion.g
        initial={{ opacity: 0 }}
        animate={
          motionOff
            ? { opacity: 1, y: 0 }
            : { opacity: 1, y: [0, -2, 0] }
        }
        transition={{
          opacity: { delay: 0.22 + delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          y: motionOff
            ? { duration: 0 }
            : { duration: 3.6, repeat: Infinity, ease: [0.42, 0, 0.58, 1], delay: delay * 1.6 },
        }}
      >
        <ellipse cx="0" cy="-38" rx="8.5" ry="9.2" fill="#0a121f" stroke={`url(#${rimId})`} strokeWidth="1" />
        <path
          d="M -14 -22 C -18 -12 -16 -2 -12 6 L -10 20 L -6 22 L 6 22 L 10 20 L 12 6 C 16 -2 18 -12 14 -22 C 8 -26 0 -28 -8 -26 C -11 -25 -13 -24 -14 -22 Z"
          fill={`url(#${gradId})`}
          stroke="rgba(0,200,255,0.12)"
          strokeWidth="0.65"
        />
        <path
          d="M -12 -6 Q -22 2 -26 14"
          fill="none"
          stroke="#0d1624"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <motion.g
          style={{ transformOrigin: '4px 0px' }}
          animate={motionOff ? { rotate: 0 } : { rotate: flip ? [-5, 6, -5] : [5, -6, 5] }}
          transition={
            motionOff
              ? { duration: 0 }
              : { duration: 2.6, repeat: Infinity, ease: [0.42, 0, 0.58, 1], delay }
          }
        >
          <g transform="translate(5, -4)">
            <PadelRacketInHand gradFace={gradFace} gradMetal={gradMetal} neonFilter={neonFilter} />
          </g>
        </motion.g>
        <path
          d="M -8 20 L -10 26 M 8 20 L 10 26"
          stroke="#050a12"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity={0.85}
        />
      </motion.g>
    </g>
  )
}
