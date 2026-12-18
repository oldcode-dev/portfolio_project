import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type LinkButtonProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark' | 'quote'
}

const linkButtonStyles = {
  primary: 'ui-button ui-button-primary',
  secondary: 'ui-button ui-button-secondary',
  dark: 'ui-button ui-button-dark',
  quote: 'ui-button ui-button-quote',
}

export function LinkButton({
  to,
  children,
  variant = 'primary',
}: LinkButtonProps) {
  return (
    <Link
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${linkButtonStyles[variant]}`}
      to={to}
    >
      {children}
    </Link>
  )
}

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  badge?: string
}

export function PageIntro({
  eyebrow,
  title,
  description,
  badge,
}: PageIntroProps) {
  return (
    <section className="bg-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:gap-5 sm:px-8 sm:py-10 md:flex-row md:items-end md:justify-between md:py-12 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-leaf">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-[-0.055em] text-forest sm:text-5xl md:text-[3.6rem] md:leading-[1.05]">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            {description}
          </p>
        </div>
        {badge && (
          <span className="shrink-0 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-leaf">
            {badge}
          </span>
        )}
      </div>
    </section>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  trailing,
}: {
  eyebrow?: string
  title: string
  trailing?: ReactNode
}) {
  return (
    <div className="mb-5 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-leaf">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-semibold tracking-[-0.045em] text-forest sm:text-[1.8rem]">
          {title}
        </h2>
      </div>
      {trailing}
    </div>
  )
}

export function InfoCard({
  number,
  title,
  children,
  footer,
}: {
  number?: string
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-white p-5">
      {number && (
        <span className="mb-3 w-fit rounded bg-mist px-2 py-1 font-mono text-[0.62rem] font-semibold text-leaf">
          {number}
        </span>
      )}
      <h3 className="text-base font-semibold text-forest">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-muted">{children}</div>
      {footer && (
        <div className="mt-auto border-t border-line pt-4">{footer}</div>
      )}
    </article>
  )
}

export function DarkCallout({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string
  title: string
  children: ReactNode
  action: ReactNode
}) {
  return (
    <aside className="rounded-lg bg-forest p-6 text-white sm:p-7">
      <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-lime">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-xl font-semibold leading-tight tracking-tight">
        {title}
      </h2>
      <div className="mt-3 text-sm leading-6 text-white/70">{children}</div>
      {action && <div className="mt-5">{action}</div>}
    </aside>
  )
}
