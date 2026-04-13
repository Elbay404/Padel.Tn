import type { ReactNode } from 'react'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

type Variant = 'primary' | 'ghost' | 'orange' | 'gradient'

const base =
  'relative inline-flex items-center justify-center overflow-hidden rounded-lg px-6 py-3 font-heading text-sm font-extrabold uppercase tracking-[0.2em] transition-colors'

const variants: Record<Variant, string> = {
  primary: 'border border-[var(--blue)] text-[var(--text)]',
  ghost:
    'border border-[var(--blue)] text-[var(--text)] before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-[var(--blue)] before:transition-transform before:duration-300 hover:before:scale-x-100',
  orange:
    'border border-[var(--orange)] text-[var(--orange)] hover:bg-[var(--orange)] hover:text-[var(--bg)]',
  gradient:
    'border-0 bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] text-white shadow-[0_0_30px_rgba(0,102,255,0.35)]',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled,
  dataCursorHover,
}: {
  children: ReactNode
  variant?: Variant
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  dataCursorHover?: boolean
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])
  const idRef = useRef(0)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const id = ++idRef.current
    setRipples((prev) => [...prev, { x: e.clientX - r.left, y: e.clientY - r.top, id }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((x) => x.id !== id))
    }, 600)
    onClick?.()
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      data-cursor-hover={dataCursorHover ?? true}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={handleClick}
    >
      {variant === 'ghost' && (
        <span className="relative z-10 mix-blend-normal">{children}</span>
      )}
      {variant !== 'ghost' && <span className="relative z-10">{children}</span>}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          className="pointer-events-none absolute h-4 w-4 rounded-full bg-white/30"
          style={{
            left: rp.x,
            top: rp.y,
            transform: 'translate(-50%, -50%)',
            animation: 'ripple-expand 0.6s ease-out forwards',
          }}
        />
      ))}
    </motion.button>
  )
}
