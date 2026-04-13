import { useCallback, useRef } from 'react'

export type TrailPoint = { x: number; y: number; id: number }

/** 6 trail dots, each 8% slower cumulative */
export function useCursorTrail(count = 6) {
  const trailRef = useRef<TrailPoint[]>(
    Array.from({ length: count }, (_, i) => ({ x: 0, y: 0, id: i })),
  )
  const posRef = useRef({ x: 0, y: 0 })

  const updateTrail = useCallback((x: number, y: number) => {
    posRef.current = { x, y }
    const t = trailRef.current
    let prevX = x
    let prevY = y
    const slow = 0.92
    for (let i = 0; i < t.length; i++) {
      const factor = Math.pow(slow, i + 1)
      t[i].x += (prevX - t[i].x) * (1 - factor)
      t[i].y += (prevY - t[i].y) * (1 - factor)
      prevX = t[i].x
      prevY = t[i].y
    }
  }, [])

  return { trailRef, posRef, updateTrail }
}
