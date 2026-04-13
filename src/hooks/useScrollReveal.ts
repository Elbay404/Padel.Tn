import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Split heading into chars and animate once on scroll */
export function useSplitHeading(text: string, enabled = true) {
  const containerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!enabled || !containerRef.current) return
    const el = containerRef.current
    const chars = el.querySelectorAll<HTMLElement>('.split-char')
    if (!chars.length) return

    const ctx = gsap.context(() => {
      gsap.from(chars, {
        y: 80,
        opacity: 0,
        duration: 0.6,
        stagger: 0.02,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [text, enabled])

  return containerRef
}
