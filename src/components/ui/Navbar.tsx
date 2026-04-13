import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useMagneticButton } from '../../hooks/useMagneticButton'
import { PreferencesMenu } from './PreferencesMenu'

const links = [
  { to: '/', label: 'Home' },
  { to: '/courts', label: 'Courts' },
  { to: '/find-match', label: 'Find a Match' },
  { to: '/my-reservations', label: 'My Reservations' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const bookMag = useMagneticButton()
  const findMag = useMagneticButton()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-[8000]"
    >
      <div
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 transition-all duration-500 md:px-8"
        style={{
          background: scrolled ? 'rgba(2,11,24,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(10,37,69,0.6)' : '1px solid transparent',
        }}
      >
        <Link to="/" className="group flex items-center gap-1" data-cursor-hover>
          <span className="font-heading text-2xl font-extrabold uppercase tracking-[0.35em] text-[var(--text)]">
            ARENA
          </span>
          <span className="font-heading text-2xl font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]">
            TN
          </span>
          <span className="logo-dot ml-1 inline-block h-2 w-2 rounded-full bg-[var(--cyan)]" />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-cursor-hover
              className={({ isActive }) =>
                `group relative font-body text-sm font-semibold uppercase tracking-[0.2em] ${
                  isActive ? 'text-[var(--cyan)]' : 'text-[var(--text)]/70 hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-[var(--cyan)] transition-transform duration-300 group-hover:scale-x-100 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <PreferencesMenu />
          <div
            ref={bookMag.ref}
            style={{ transform: `translate(${bookMag.offset.x}px, ${bookMag.offset.y}px)` }}
            onMouseMove={bookMag.onMove}
            onMouseLeave={bookMag.onLeave}
          >
            <Link to="/courts" data-cursor-hover>
              <span className="inline-flex rounded-lg border border-[var(--blue)] px-5 py-2 font-heading text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--text)] transition-colors hover:bg-[var(--blue)]">
                Book Court
              </span>
            </Link>
          </div>
          <div
            ref={findMag.ref}
            style={{ transform: `translate(${findMag.offset.x}px, ${findMag.offset.y}px)` }}
            onMouseMove={findMag.onMove}
            onMouseLeave={findMag.onLeave}
          >
            <Link to="/find-match" data-cursor-hover>
              <span className="inline-flex rounded-lg border border-[var(--orange)] px-5 py-2 font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--orange)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--bg)]">
                ⚡ Find a Match
              </span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <PreferencesMenu />
          <button
            type="button"
            className="relative z-[9001] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg2)]"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            data-cursor-hover
          >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-6 bg-[var(--text)]"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-6 bg-[var(--text)]"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-6 bg-[var(--text)]"
          />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[9000] flex flex-col bg-[var(--bg)]/95 px-8 pb-16 pt-28 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.nav
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
              className="flex flex-col gap-8"
            >
              {links.map((l) => (
                <motion.div
                  key={l.to}
                  variants={{
                    hidden: { opacity: 0, x: -40 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="font-heading text-3xl font-extrabold uppercase tracking-[0.2em] text-[var(--text)]"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -40 },
                  show: { opacity: 1, x: 0 },
                }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  to="/courts"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-[var(--blue)] py-3 text-center font-heading text-sm font-extrabold uppercase tracking-[0.25em]"
                >
                  Book Court
                </Link>
                <Link
                  to="/find-match"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-[var(--orange)] py-3 text-center font-heading text-sm font-extrabold uppercase tracking-[0.25em] text-[var(--orange)]"
                >
                  ⚡ Find a Match
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
