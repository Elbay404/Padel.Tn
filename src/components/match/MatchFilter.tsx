import { motion } from 'framer-motion'
import type { Skill } from '../../data/players'

const SKILLS: Skill[] = ['Beginner', 'Intermediate', 'Advanced', 'Pro']
const TIMES = ['Morning', 'Afternoon', 'Evening', 'Night'] as const

const skillBadge: Record<Skill, string> = {
  Beginner: 'bg-[var(--green)]/20 text-[var(--green)] border-[var(--green)]/40',
  Intermediate: 'bg-[var(--blue)]/20 text-[var(--blue)] border-[var(--blue)]/40',
  Advanced: 'bg-[var(--orange)]/20 text-[var(--orange)] border-[var(--orange)]/40',
  Pro: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
}

export function MatchFilter({
  skill,
  setSkill,
  times,
  setTimes,
  indoor,
  setIndoor,
  distance,
  setDistance,
  gender,
  setGender,
  age,
  setAge,
  onSearch,
}: {
  skill: Skill | 'All'
  setSkill: (s: Skill | 'All') => void
  times: Set<string>
  setTimes: (fn: (s: Set<string>) => Set<string>) => void
  indoor: boolean | null
  setIndoor: (v: boolean | null) => void
  distance: number
  setDistance: (n: number) => void
  gender: string
  setGender: (g: string) => void
  age: [number, number]
  setAge: (a: [number, number]) => void
  onSearch: () => void
}) {
  return (
    <aside className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
      <div>
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--orange)]">
          Skill
        </p>
        <div className="mt-3 flex flex-col gap-2">
          {['All', ...SKILLS].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSkill(s as Skill | 'All')}
              data-cursor-hover
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-bold uppercase tracking-widest ${
                skill === s
                  ? 'border-[var(--orange)] bg-[var(--orange)]/10 text-[var(--text)]'
                  : 'border-[var(--border)] text-[var(--text)]/70'
              }`}
            >
              {s}
              {s !== 'All' && (
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] ${skillBadge[s as Skill]}`}
                >
                  {s.slice(0, 3)}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--orange)]">
          Time preference
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TIMES.map((t) => {
            const on = times.has(t)
            return (
              <button
                key={t}
                type="button"
                onClick={() =>
                  setTimes((prev) => {
                    const n = new Set(prev)
                    if (n.has(t)) n.delete(t)
                    else n.add(t)
                    return n
                  })
                }
                data-cursor-hover
                className={`rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest ${
                  on
                    ? 'border-[var(--orange)] bg-[var(--orange)]/15 text-[var(--orange)]'
                    : 'border-[var(--border)] text-[var(--text)]/60'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--orange)]">
          Court type
        </p>
        <div className="mt-3 flex gap-2">
          {(
            [
              { k: null, label: 'Any' },
              { k: true, label: 'Indoor' },
              { k: false, label: 'Outdoor' },
            ] as const
          ).map((o) => (
            <button
              key={String(o.k)}
              type="button"
              onClick={() => setIndoor(o.k)}
              data-cursor-hover
              className={`flex-1 rounded-lg border py-2 text-[10px] font-extrabold uppercase tracking-widest ${
                indoor === o.k
                  ? 'border-[var(--orange)] text-[var(--orange)]'
                  : 'border-[var(--border)] text-[var(--text)]/60'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--text)]/50">
          <span>Distance</span>
          <span>{distance} km</span>
        </div>
        <input
          type="range"
          min={1}
          max={30}
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          className="mt-2 w-full accent-[var(--orange)]"
        />
      </div>

      <div>
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--orange)]">
          Gender preference
        </p>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-sm text-[var(--text)]"
        >
          {['Any', 'Men', 'Women', 'Mixed'].map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--text)]/50">
          <span>Age range</span>
          <span>
            {age[0]}–{age[1]}
          </span>
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="range"
            min={16}
            max={60}
            value={age[0]}
            onChange={(e) => setAge([Number(e.target.value), Math.max(Number(e.target.value), age[1])])}
            className="w-1/2 accent-[var(--orange)]"
          />
          <input
            type="range"
            min={16}
            max={60}
            value={age[1]}
            onChange={(e) => setAge([Math.min(age[0], Number(e.target.value)), Number(e.target.value)])}
            className="w-1/2 accent-[var(--orange)]"
          />
        </div>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={onSearch}
        data-cursor-hover
        className="w-full rounded-xl bg-gradient-to-r from-[var(--orange)] to-amber-500 py-3 font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--bg)] shadow-[0_0_30px_rgba(255,107,0,0.35)]"
      >
        Find Matches
      </motion.button>
    </aside>
  )
}
