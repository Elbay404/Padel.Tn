import { useEffect } from 'react'
import { usePreferencesStore } from '../../store/usePreferencesStore'

/** Mirror preferences to <html> for CSS + a11y hints */
export function PreferencesSync() {
  const reducedMotion = usePreferencesStore((s) => s.reducedMotion)
  const compactLayout = usePreferencesStore((s) => s.compactLayout)

  useEffect(() => {
    const root = document.documentElement
    root.toggleAttribute('data-reduced-motion', reducedMotion)
    root.setAttribute('data-layout', compactLayout ? 'compact' : 'comfortable')
  }, [reducedMotion, compactLayout])

  return null
}
