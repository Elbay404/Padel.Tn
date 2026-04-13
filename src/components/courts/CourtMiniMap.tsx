import type { SVGAttributes } from 'react'
import { SvgDrawPath } from '../animations/SvgDrawPath'

export function CourtMiniMap({
  className = '',
  ...rest
}: { className?: string } & SVGAttributes<SVGSVGElement>) {
  return (
    <SvgDrawPath className={`w-full ${className}`} viewBox="0 0 200 120" {...rest}>
      <rect
        x="8"
        y="8"
        width="184"
        height="104"
        rx="10"
        stroke="rgba(0,200,255,0.35)"
        strokeWidth="2"
        fill="none"
      />
      <line x1="100" y1="8" x2="100" y2="112" stroke="rgba(0,102,255,0.5)" strokeWidth="2" />
      <circle cx="100" cy="60" r="18" stroke="rgba(0,200,255,0.45)" strokeWidth="2" fill="none" />
      <path
        d="M 8 60 H 40 M 160 60 H 192"
        stroke="rgba(0,102,255,0.55)"
        strokeWidth="2"
        fill="none"
      />
    </SvgDrawPath>
  )
}
