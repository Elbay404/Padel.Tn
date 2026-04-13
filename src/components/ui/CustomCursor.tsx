import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'

const LAG = 0.12
const TRAIL = 6

export function CustomCursor() {
  const [enabled, setEnabled] = useState(true)
  const [hover, setHover] = useState(false)
  const [clickFlash, setClickFlash] = useState(false)
  const inner = useRef({ x: 0, y: 0 })
  const outer = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })
  const trail = useRef(Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 })))
  const [, tick] = useState(0)

  const raf = useRef<number>(0)

  const loop = useCallback(() => {
    const m = mouse.current
    inner.current.x += (m.x - inner.current.x) * 0.35
    inner.current.y += (m.y - inner.current.y) * 0.35
    outer.current.x += (m.x - outer.current.x) * (1 - LAG)
    outer.current.y += (m.y - outer.current.y) * (1 - LAG)

    let px = m.x
    let py = m.y
    const slow = 0.92
    for (let i = 0; i < trail.current.length; i++) {
      const f = Math.pow(slow, i + 1)
      trail.current[i].x += (px - trail.current[i].x) * (1 - f)
      trail.current[i].y += (py - trail.current[i].y) * (1 - f)
      px = trail.current[i].x
      py = trail.current[i].y
    }

    tick((t) => t + 1)
    raf.current = requestAnimationFrame(loop)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setEnabled(false)
      return
    }

    const move = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const down = () => {
      setClickFlash(true)
      setTimeout(() => setClickFlash(false), 160)
    }

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (
        t.closest(
          'a,button,input,textarea,select,label,[data-cursor-hover],[role="button"],[role="dialog"]',
        )
      ) {
        setHover(true)
      } else {
        setHover(false)
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseover', over)
    raf.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf.current)
    }
  }, [loop])

  if (!enabled) return null

  const ix = inner.current.x
  const iy = inner.current.y
  const ox = outer.current.x
  const oy = outer.current.y

  const innerSize = hover ? 4 : 10
  const outerSize = hover ? 50 : 34
  const outerBorder = hover ? '1px solid rgba(0,200,255,0.95)' : '1px solid rgba(0,200,255,0.35)'

  /** Portal + high z-index: modals (10k) and loading (12k) sit in body; cursor was 9998 and hid behind them while body uses cursor:none */
  const layer = (
    <div className="pointer-events-none fixed inset-0 z-[16000]" aria-hidden>
      {trail.current.map((p, i) => (
        <div
          key={i}
          className="fixed rounded-full bg-[var(--cyan)]"
          style={{
            width: 6 - i * 0.6,
            height: 6 - i * 0.6,
            left: p.x,
            top: p.y,
            opacity: 0.35 - i * 0.045,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
      <div
        className="fixed rounded-full border mix-blend-difference bg-[var(--cyan)] shadow-[0_0_18px_rgba(0,200,255,0.9)]"
        style={{
          width: innerSize,
          height: innerSize,
          left: ix,
          top: iy,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s,height 0.2s',
        }}
      />
      <div
        className="fixed rounded-full"
        style={{
          width: outerSize,
          height: outerSize,
          left: ox,
          top: oy,
          border: outerBorder,
          transform: `translate(-50%, -50%) scale(${clickFlash ? 0.6 : 1})`,
          transition:
            'width 0.25s,height 0.25s,border 0.25s,transform 0.12s ease-out',
        }}
      />
    </div>
  )

  return createPortal(layer, document.body)
}
