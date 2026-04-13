import { useEffect, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'

const path =
  'M 20 120 C 120 40, 200 40, 280 120 S 440 200, 520 120'

export function RacketClash() {
  const [clash, setClash] = useState(false)
  const ball = useAnimationControls()

  useEffect(() => {
    let mounted = true
    const run = async () => {
      while (mounted) {
        await ball.start({
          offsetDistance: ['0%', '100%'],
          transition: { duration: 2, ease: 'easeInOut' },
        })
        setClash(true)
        setTimeout(() => setClash(false), 200)
        await ball.start({
          offsetDistance: ['100%', '0%'],
          transition: { duration: 2, ease: 'easeInOut' },
        })
        setClash(true)
        setTimeout(() => setClash(false), 200)
      }
    }
    run()
    return () => {
      mounted = false
    }
  }, [ball])

  return (
    <section className="relative overflow-hidden border-y border-[var(--border)] bg-[#010814] py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-heading text-xs font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]">
            Engineered intensity
          </p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3.25rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]">
            Every rally hits harder
          </h2>
          <p className="mt-4 max-w-md font-body text-lg text-[var(--text)]/70">
            Precision lighting, pro-grade surfaces, and matchmaking tuned for players who refuse to
            slow down.
          </p>
        </div>

        <div className="relative h-[320px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 540 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path id="ballPath" d={path} stroke="transparent" />
          </svg>

          <motion.div
            className="absolute left-[8%] top-1/2 w-40 -translate-y-1/2 md:left-[6%]"
            animate={{ x: [-120, -20], rotate: [-45, -20] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          >
            <RacketSvg flip />
          </motion.div>
          <motion.div
            className="absolute right-[8%] top-1/2 w-40 -translate-y-1/2 md:right-[6%]"
            animate={{ x: [120, 20], rotate: [45, 20] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          >
            <RacketSvg />
          </motion.div>

          <motion.div
            className="absolute h-5 w-5 rounded-full bg-[var(--orange)] shadow-[0_0_20px_rgba(255,107,0,0.9)]"
            style={{
              offsetPath: `path('${path}')`,
              offsetRotate: '0deg',
            }}
            initial={{ offsetDistance: '0%' }}
            animate={ball}
          />

          {clash && (
            <div className="pointer-events-none absolute left-[46%] top-[42%]">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="absolute left-0 top-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--cyan)]"
                  initial={{ scale: 0, opacity: 0.85 }}
                  animate={{ scale: 4.5, opacity: 0 }}
                  transition={{ duration: 0.85, delay: i * 0.07, ease: 'easeOut' }}
                />
              ))}
              <SparkBurst />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function RacketSvg({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 200"
      className={flip ? 'scale-x-[-1]' : ''}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="52" y="120" width="16" height="70" rx="4" fill="#0b1220" />
      <ellipse cx="60" cy="70" rx="48" ry="62" stroke="#0066ff" strokeWidth="6" fill="#050d1f" />
      <ellipse
        cx="60"
        cy="70"
        rx="40"
        ry="52"
        stroke="#00c8ff"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
    </svg>
  )
}

function SparkBurst() {
  return (
    <div className="relative h-1 w-1">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 h-1 w-6 origin-left rounded-full bg-gradient-to-r from-[var(--cyan)] to-transparent"
          style={{ rotate: `${i * 30}deg` }}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1.4, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
