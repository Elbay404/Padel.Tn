export type ClientFieldErrors = Partial<Record<'clientFullName' | 'clientEmail' | 'clientPhone', string>>

export function validateBookingClient(input: {
  clientFullName: string
  clientEmail: string
  clientPhone: string
}): ClientFieldErrors | null {
  const errors: ClientFieldErrors = {}
  const name = input.clientFullName.trim()
  if (name.length < 2) errors.clientFullName = 'Enter your full name (at least 2 characters).'

  const email = input.clientEmail.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.clientEmail = 'Enter a valid email address.'

  const digits = input.clientPhone.replace(/\D/g, '')
  if (digits.length < 8) errors.clientPhone = 'Enter a valid phone number (8+ digits).'

  return Object.keys(errors).length ? errors : null
}

export function BookingClientFields({
  clientFullName,
  clientEmail,
  clientPhone,
  onFullName,
  onEmail,
  onPhone,
  errors,
}: {
  clientFullName: string
  clientEmail: string
  clientPhone: string
  onFullName: (v: string) => void
  onEmail: (v: string) => void
  onPhone: (v: string) => void
  errors: ClientFieldErrors
}) {
  const field =
    'w-full rounded-xl border bg-[var(--bg2)] px-3 py-2.5 font-body text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text)]/35 focus:border-[var(--cyan)]'
  const errBorder = (key: keyof ClientFieldErrors) =>
    errors[key] ? 'border-red-400/50' : 'border-[var(--border)]'

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[var(--text)]/45">
          Your details
        </p>
        <p className="mb-4 text-xs text-[var(--text)]/50">
          We use this for confirmations and check-in at the stadium.
        </p>
      </div>

      <div>
        <label htmlFor="book-name" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-widest text-[var(--text)]/55">
          Full name
        </label>
        <input
          id="book-name"
          type="text"
          autoComplete="name"
          value={clientFullName}
          onChange={(e) => onFullName(e.target.value)}
          className={`${field} ${errBorder('clientFullName')}`}
          placeholder="e.g. Ahmed Ben Ali"
          data-cursor-hover
        />
        {errors.clientFullName && (
          <p className="mt-1 text-[11px] text-red-300/90">{errors.clientFullName}</p>
        )}
      </div>

      <div>
        <label htmlFor="book-email" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-widest text-[var(--text)]/55">
          Email
        </label>
        <input
          id="book-email"
          type="email"
          autoComplete="email"
          value={clientEmail}
          onChange={(e) => onEmail(e.target.value)}
          className={`${field} ${errBorder('clientEmail')}`}
          placeholder="you@example.com"
          data-cursor-hover
        />
        {errors.clientEmail && <p className="mt-1 text-[11px] text-red-300/90">{errors.clientEmail}</p>}
      </div>

      <div>
        <label htmlFor="book-phone" className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-widest text-[var(--text)]/55">
          Phone
        </label>
        <input
          id="book-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={clientPhone}
          onChange={(e) => onPhone(e.target.value)}
          className={`${field} ${errBorder('clientPhone')}`}
          placeholder="+216 XX XXX XXX"
          data-cursor-hover
        />
        {errors.clientPhone && <p className="mt-1 text-[11px] text-red-300/90">{errors.clientPhone}</p>}
      </div>
    </div>
  )
}
