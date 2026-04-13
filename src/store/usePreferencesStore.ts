import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface PreferencesState {
  /** Minimize hero & page motion (accessibility) */
  reducedMotion: boolean
  /** Tighter vertical spacing on key pages */
  compactLayout: boolean
  /** Stadium wash pulse, tier breathing, ball glow loop */
  heroAtmosphere: boolean
  /** Soft arc of “crowd lights” behind the bowl */
  stadiumConstellation: boolean
  setReducedMotion: (v: boolean) => void
  setCompactLayout: (v: boolean) => void
  setHeroAtmosphere: (v: boolean) => void
  setStadiumConstellation: (v: boolean) => void
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      reducedMotion: false,
      compactLayout: false,
      heroAtmosphere: true,
      stadiumConstellation: true,
      setReducedMotion: (v) => set({ reducedMotion: v }),
      setCompactLayout: (v) => set({ compactLayout: v }),
      setHeroAtmosphere: (v) => set({ heroAtmosphere: v }),
      setStadiumConstellation: (v) => set({ stadiumConstellation: v }),
    }),
    { name: 'arena-tn-preferences' },
  ),
)
