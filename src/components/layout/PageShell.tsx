import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DynamicBackground } from './DynamicBackground'

gsap.registerPlugin(ScrollTrigger)

export function PageShell({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="relative min-h-screen text-[var(--text)]">
      <DynamicBackground />
      <div
        ref={gridRef}
        className="pointer-events-none fixed inset-0 z-[1] bg-app-grid opacity-25"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
