import { useCallback, useRef, useState } from 'react'

const RADIUS = 80
const STRENGTH = 0.3

export function useMagneticButton() {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist > RADIUS) {
      setOffset({ x: 0, y: 0 })
      return
    }
    setOffset({ x: dx * STRENGTH, y: dy * STRENGTH })
  }, [])

  const onLeave = useCallback(() => setOffset({ x: 0, y: 0 }), [])

  return { ref, offset, onMove, onLeave }
}
