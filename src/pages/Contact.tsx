import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 md:px-8 md:pt-32">
      <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[var(--cyan)]">
          Get in touch
        </p>
        <h1 className="mt-3 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold uppercase tracking-[0.12em] text-[var(--text)]">
          Contact ARENA TN
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text)]/65">
          Bookings help, partnerships, or venue questions — our team replies within one business day.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-10 lg:grid-cols-5">
        <motion.section
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
        >
          <form
            onSubmit={submit}
            className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/45">
                  Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-shadow focus:border-[var(--cyan)] focus:ring-1 focus:ring-[var(--cyan)]"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/45">
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-shadow focus:border-[var(--cyan)] focus:ring-1 focus:ring-[var(--cyan)]"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/45">
                Phone <span className="font-normal text-[var(--text)]/35">(optional)</span>
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-shadow focus:border-[var(--cyan)] focus:ring-1 focus:ring-[var(--cyan)]"
                placeholder="+216 …"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/45">
                Subject
              </span>
              <select
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--cyan)]"
              >
                <option value="">Choose a topic</option>
                <option value="booking">Court booking</option>
                <option value="membership">Membership / pricing</option>
                <option value="event">Corporate / events</option>
                <option value="partner">Partnership</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)]/45">
                Message
              </span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-2 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg2)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-shadow focus:border-[var(--cyan)] focus:ring-1 focus:ring-[var(--cyan)]"
                placeholder="How can we help?"
              />
            </label>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-gradient-to-r from-[var(--blue)] to-[var(--cyan)] py-4 font-heading text-xs font-extrabold uppercase tracking-[0.3em] text-white shadow-[0_0_28px_rgba(0,102,255,0.35)]"
              data-cursor-hover
            >
              Send message
            </motion.button>

            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-sm font-semibold text-[var(--green)]"
              >
                Thanks — this is a demo UI; connect the form to your API or email service.
              </motion.p>
            )}
          </form>
        </motion.section>

        <motion.aside
          className="space-y-6 lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.28em] text-[var(--cyan)]">
              Headquarters
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text)]/75">
              Les Berges du Lac 2
              <br />
              Tunis, Tunisia
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.28em] text-[var(--cyan)]">
              Direct lines
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text)]/75">
              <li>
                <span className="text-[var(--text)]/45">Email</span>
                <br />
                <a
                  href="mailto:hello@arenatn.tn"
                  className="text-[var(--cyan)] hover:underline"
                  data-cursor-hover
                >
                  hello@arenatn.tn
                </a>
              </li>
              <li>
                <span className="text-[var(--text)]/45">Phone</span>
                <br />
                <a href="tel:+21600000000" className="text-[var(--cyan)] hover:underline" data-cursor-hover>
                  +216 XX XXX XXX
                </a>
              </li>
              <li>
                <span className="text-[var(--text)]/45">WhatsApp</span>
                <br />
                <a
                  href="https://wa.me/21600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--green)] hover:underline"
                  data-cursor-hover
                >
                  Chat with us
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.28em] text-[var(--cyan)]">
              Hours
            </h2>
            <p className="mt-4 text-sm text-[var(--text)]/75">
              Daily · 6:00 — 00:00
              <br />
              <span className="text-[var(--text)]/45">Support: 9:00 — 20:00 CET</span>
            </p>
            <Link
              to="/courts"
              className="mt-6 inline-flex rounded-lg border border-[var(--blue)] px-4 py-2 font-heading text-[10px] font-extrabold uppercase tracking-[0.25em] text-[var(--text)] transition-colors hover:bg-[var(--blue)]"
              data-cursor-hover
            >
              Book a court
            </Link>
          </div>
        </motion.aside>
      </div>
    </main>
  )
}
