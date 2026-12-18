import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DarkCallout, LinkButton, PageIntro } from '../components/Ui'

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  autoComplete,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
  autoComplete?: string
}) {
  return (
    <label className="block text-xs font-semibold text-ink">
      {label}{required && ' *'}
      <input
        className="mt-1.5 min-h-10 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm font-normal text-ink placeholder:text-muted/80 focus:border-leaf focus:outline-none"
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        type={type}
      />
    </label>
  )
}

function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string
  name: string
  options: string[]
  required?: boolean
}) {
  return (
    <label className="block text-xs font-semibold text-ink">
      {label}{required && ' *'}
      <select
        className="mt-1.5 min-h-10 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm font-normal text-ink focus:border-leaf focus:outline-none"
        defaultValue=""
        name={name}
        required={required}
      >
        <option disabled value="">Choose an option</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

function TextAreaField({
  label,
  name,
  placeholder,
  required = false,
}: {
  label: string
  name: string
  placeholder: string
  required?: boolean
}) {
  return (
    <label className="block text-xs font-semibold text-ink">
      {label}{required && ' *'}
      <textarea
        className="mt-1.5 min-h-24 w-full resize-y rounded-md border border-line bg-paper px-3 py-2 text-sm font-normal leading-5 text-ink placeholder:text-muted/80 focus:border-leaf focus:outline-none"
        name={name}
        placeholder={placeholder}
        required={required}
      />
    </label>
  )
}

function FormPanel({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <h2 className="text-xl font-semibold tracking-tight text-forest">{title}</h2>
        <span className="font-mono text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-leaf">* Required</span>
      </div>
      {children}
    </section>
  )
}

function BookingPage() {
  const navigate = useNavigate()

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate('/booking-confirmation')
  }

  return (
    <>
      <PageIntro
        eyebrow="Training / Booking request"
        title="Book a session"
        description="Tell me when you’re free and what you want to work on. I’ll email you to confirm the time."
      />
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,2fr)_minmax(260px,.8fr)] lg:px-10">
        <FormPanel title="Your booking details">
          <form className="grid gap-3 sm:grid-cols-2" onSubmit={submitBooking}>
            <Field label="Full name" name="name" placeholder="Your name" required autoComplete="name" />
            <Field label="Email address" name="email" placeholder="you@example.com" required type="email" autoComplete="email" />
            <Field label="Preferred date" name="date" required type="date" />
            <Field label="Preferred time" name="time" placeholder="e.g. 10:00 AM GMT (Ghana time)" required />
            <div className="sm:col-span-2">
              <TextAreaField label="What would you like to work on?" name="topic" placeholder="Describe what you'd like help with." required />
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
              <button className="min-h-10 rounded-md bg-forest px-4 py-2.5 text-sm font-semibold text-lime transition-colors hover:bg-leaf" type="submit">
                Send booking request ↗
              </button>
              <p className="text-xs text-muted">Please don’t include passwords or sensitive data.</p>
            </div>
          </form>
        </FormPanel>
        <DarkCallout
          eyebrow="Selected session"
          title="Safer accounts"
          action={null}
        >
          <p>A private video session to set up better account protection, together.</p>
          <dl className="mt-4 space-y-3 border-t border-white/15 pt-4 text-sm">
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Format</dt><dd className="mt-1">1:1 video call</dd></div>
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Duration / sample price</dt><dd className="mt-1">45 minutes · GH₵350</dd></div>
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Payment</dt><dd className="mt-1">No payment until your time is confirmed.</dd></div>
          </dl>
        </DarkCallout>
      </div>
    </>
  )
}

function QuotePage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const formData = new FormData(event.currentTarget)
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/request-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })
      const result: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'error' in result &&
          typeof result.error === 'string'
            ? result.error
            : 'We could not send your request. Please try again or email techwithernie@gmail.com.'
        setSubmitError(message)
        return
      }

      if (
        typeof result !== 'object' ||
        result === null ||
        !('confirmationSent' in result) ||
        typeof result.confirmationSent !== 'boolean'
      ) {
        setSubmitError('We could not confirm your request. Please try again or email techwithernie@gmail.com.')
        return
      }

      navigate('/quote-confirmation', {
        state: { confirmationSent: result.confirmationSent },
      })
    } catch {
      setSubmitError('We could not send your request. Please try again or email techwithernie@gmail.com.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Support / Project inquiry"
        title="Request a quote"
        description="Tell me what you need help with. I’ll reply with any follow-up questions, an estimated price, and next steps."
      />
      <div className="mx-auto grid max-w-6xl gap-5 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,2fr)_minmax(260px,.8fr)] lg:px-10">
        <FormPanel title="Your project details">
          <form
            aria-busy={isSubmitting}
            className="grid gap-3 sm:grid-cols-2"
            onSubmit={submitQuote}
          >
            <div aria-hidden="true" className="absolute left-[-10000px] top-auto size-px overflow-hidden">
              <label htmlFor="website">Leave this field empty</label>
              <input autoComplete="off" id="website" name="website" tabIndex={-1} />
            </div>
            <Field label="Full name" name="name" placeholder="Your name" required autoComplete="name" />
            <Field label="Email address" name="email" placeholder="you@example.com" required type="email" autoComplete="email" />
            <Field label="Organization" name="organization" placeholder="Optional" autoComplete="organization" />
            <SelectField label="What do you need help with?" name="service" options={['IT troubleshooting & setup', 'Wi-Fi & internet support', 'Email & business software', 'Backup & file transfer', 'Account & device protection', 'Virus removal', 'Professional web design', 'Other']} required />
            <SelectField label="Target timeline" name="timeline" options={['As soon as possible', 'Within 2 weeks', 'Within a month', 'Flexible']} />
            <SelectField label="Estimated budget" name="budget" options={['Not sure yet', 'Under GH₵500', 'GH₵500–1,500', 'GH₵1,500+']} />
            <div className="sm:col-span-2">
              <TextAreaField label="Describe the issue and tell me your town or area" name="details" placeholder="Share what you need, what's happening, and where you're based." required />
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1 sm:col-span-2">
              <button
                className="ui-button ui-button-quote min-h-10 rounded-md px-4 py-2.5 text-sm disabled:cursor-wait disabled:opacity-60"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? 'Sending request…' : 'Send quote request ↗'}
              </button>
              <p className="text-xs text-muted">
                We’ll email your request to Tech with Ernie and send a brief receipt confirmation. Please don’t include passwords or sensitive data.
              </p>
              {submitError && (
                <p className="text-sm text-red-700 sm:col-span-2" role="alert">
                  {submitError}
                </p>
              )}
            </div>
          </form>
        </FormPanel>
        <DarkCallout eyebrow="What to expect" title="Clear scope, no pressure" action={null}>
          <p>I’ll review your request, confirm what’s included, and share an estimate before any work starts.</p>
          <dl className="mt-4 space-y-3 border-t border-white/15 pt-4 text-sm">
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Response time</dt><dd className="mt-1">Within 2 business days</dd></div>
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Good to know</dt><dd className="mt-1">There’s no charge to request a quote.</dd></div>
            <div><dt className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/55">Service area</dt><dd className="mt-1">Remote support in Ghana</dd></div>
          </dl>
        </DarkCallout>
      </div>
    </>
  )
}

function ConfirmationPage({
  kind,
}: {
  kind: 'booking' | 'quote'
}) {
  const isBooking = kind === 'booking'
  const location = useLocation()
  const confirmationSent =
    typeof location.state !== 'object' ||
    location.state === null ||
    !('confirmationSent' in location.state) ||
    location.state.confirmationSent !== false

  return (
    <section className="mx-auto flex max-w-6xl justify-center px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
      <div aria-live="polite" className="w-full max-w-2xl rounded-xl border border-line bg-white p-6 sm:p-8" role="status">
        <div aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-lime text-xl font-bold text-forest">✓</div>
        <p className="mt-4 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-leaf">
          {isBooking ? 'Booking / Request received' : 'Quote / Request received'}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-forest sm:text-4xl">
          {isBooking ? 'Booking request received' : 'Quote request received'}
        </h1>
        <p className="mt-3 text-base leading-6 text-muted">
          {isBooking
            ? 'In the live site, Ernie would email you to confirm the session time and send a video call link.'
            : confirmationSent
              ? 'Thanks for reaching out. Ernie has received your quote request and will review your project details and reply within 2 business days.'
              : 'Your quote request has been received, but we could not send a receipt email. Ernie will still review your details and reply within 2 business days.'}
        </p>
        {isBooking && (
          <div className="mt-4 border-t border-line pt-4">
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">Prototype preview</p>
            <p className="mt-1 text-sm text-muted">No request was sent and no payment was collected.</p>
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <LinkButton to="/">Back to home</LinkButton>
          <LinkButton to={isBooking ? '/training' : '/resources'} variant="secondary">
            {isBooking ? 'View training' : 'Browse resources'}
          </LinkButton>
        </div>
      </div>
    </section>
  )
}

function BookingConfirmationPage() {
  return <ConfirmationPage kind="booking" />
}

function QuoteConfirmationPage() {
  return <ConfirmationPage kind="quote" />
}

export {
  BookingConfirmationPage,
  BookingPage,
  QuoteConfirmationPage,
  QuotePage,
}
