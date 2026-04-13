import { useEffect, useRef, type SVGAttributes } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SvgDrawPath({
  children,
  className = '',
  ...rest
}: {
  children: React.ReactNode
  className?: string
} & SVGAttributes<SVGSVGElement>) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll<SVGGeometryElement>(
        'path, line, polyline, rect, circle',
      )
      paths.forEach((p) => {
        try {
          const len = p.getTotalLength?.() ?? 100
          gsap.set(p, {
            strokeDasharray: len,
            strokeDashoffset: len,
          })
          gsap.to(p, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svg,
              start: 'top 80%',
              once: true,
            },
          })
        } catch {
          /* ignore */
        }
      })
    }, svg)

    return () => ctx.revert()
  }, [])

  return (
    <svg ref={ref} className={className} {...rest}>
      {children}
    </svg>
  )
}
