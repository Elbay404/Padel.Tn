import type { Skill } from '../../data/players'

const skillColors: Record<Skill, string> = {
  Beginner: '#00ff88',
  Intermediate: '#0066ff',
  Advanced: '#ff6b00',
  Pro: '#a855f7',
}

export function PlayerAvatar({
  initials,
  skill,
  status,
}: {
  initials: string
  skill: Skill
  status: 'online' | 'away'
}) {
  const ring = skillColors[skill]
  return (
    <div className="relative">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full font-heading text-sm font-extrabold text-[var(--bg)]"
        style={{ background: ring }}
      >
        {initials}
      </div>
      <span
        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--card)] ${
          status === 'online'
            ? 'bg-[var(--green)] shadow-[0_0_10px_var(--green)]'
            : 'bg-amber-400'
        }`}
      />
    </div>
  )
}
