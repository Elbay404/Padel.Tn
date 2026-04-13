import { useSplitHeading } from '../../hooks/useScrollReveal'

export function SplitHeading({ text, className = '' }: { text: string; className?: string }) {
  const ref = useSplitHeading(text)
  const chars = text.split('').map((ch, i) => (
    <span key={i} className="split-char inline-block">
      {ch === ' ' ? '\u00a0' : ch}
    </span>
  ))
  return (
    <h2 ref={ref} className={className}>
      {chars}
    </h2>
  )
}
