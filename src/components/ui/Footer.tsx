import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg2)] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center text-sm text-[var(--text)]/60 md:flex-row md:text-left">
        <div>
          <div className="font-heading text-lg font-extrabold uppercase tracking-[0.35em] text-[var(--text)]">
            ARENA<span className="text-[var(--cyan)]">TN</span>
          </div>
          <p className="mt-2 font-body tracking-wide">Tunisia&apos;s premium padel network.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-semibold uppercase tracking-widest">
          <Link to="/courts" className="hover:text-[var(--cyan)]" data-cursor-hover>
            Courts
          </Link>
          <Link to="/find-match" className="hover:text-[var(--orange)]" data-cursor-hover>
            Find a Match
          </Link>
          <Link to="/my-reservations" className="hover:text-[var(--blue)]" data-cursor-hover>
            Reservations
          </Link>
          <Link to="/contact" className="hover:text-[var(--cyan)]" data-cursor-hover>
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
