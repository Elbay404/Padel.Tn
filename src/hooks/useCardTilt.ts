import { useCallback, useRef, useState } from 'react'

export function useCardTilt(max = 12) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      const rx = (py - 0.5) * -2 * max
      const ry = (px - 0.5) * 2 * max
      setStyle({
        transform: `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`,
        transition: 'transform 0.05s linear',
      })
    },
    [max],
  )

  const onLeave = useCallback(() => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)',
      transition: 'transform 0.35s ease',
    })
  }, [])

  return { ref, style, onMove, onLeave }
}
