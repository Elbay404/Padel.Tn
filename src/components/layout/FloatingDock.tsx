import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function FloatingDock() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.a
        href="https://wa.me/21600000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[7500] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl shadow-[0_12px_40px_rgba(37,211,102,0.45)]"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.08 }}
        data-cursor-hover
      >
        <span className="absolute inset-0 rounded-full bg-white/20" />
        <span className="relative">💬</span>
      </motion.a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 right-6 z-[7500] rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[var(--cyan)] shadow-lg"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-cursor-hover
          >
            Top
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
