import { Link } from 'react-router-dom'
import { DarkCallout, InfoCard, LinkButton, PageIntro, SectionTitle } from '../components/Ui'

const tips = [
  {
    number: '01 / Email safety',
    title: 'Pause before you click',
    text: 'If an urgent message asks you to sign in, open the service directly rather than following the link. Report the message if it looks suspicious.',
  },
  {
    number: '02 / Device care',
    title: 'Turn on auto-updates',
    text: 'Enable automatic updates for your operating system and browser. Restart when prompted so pending security fixes can finish installing.',
  },
  {
    number: '03 / Backups',
    title: 'Test your backups',
    text: 'Keep a versioned backup somewhere separate from your device. Try restoring one non-sensitive file to check that it works.',
  },
]

const checklist = [
  ['Use a unique password', 'Give this account a password you do not use anywhere else. A password manager can generate and store it for you.'],
  ['Turn on multi-factor authentication', 'Use a passkey if it’s offered, or add an authenticator app as a second step.'],
  ['Save recovery options', 'Check your recovery email and phone number. Store any recovery codes somewhere safe that you can reach without signing in.'],
  ['Review active sessions', 'Look through the devices signed in to your account. If you see an unfamiliar device, sign it out and review the account’s recent activity.'],
  ['Turn on sign-in alerts', 'If the service offers them, enable alerts for new sign-ins so you can respond early when something looks wrong.'],
]

function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Resources / Tech with Ernie"
        title="Security resources"
        description="Plain-language checklists and quick tips for protecting your accounts, devices, and files."
        badge="Free to explore"
      />
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="flex flex-col gap-5 rounded-lg bg-forest p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-lime">Featured guide / 5 min read</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Account safety checklist</h2>
            <p className="mt-1 text-sm text-white/70">Five steps to protect an account and make it easier to recover.</p>
          </div>
          <LinkButton to="/resources/account-safety-checklist">Read the checklist ↗</LinkButton>
        </div>
        <div className="mt-7">
          <SectionTitle
            title="Quick tips"
            trailing={<span className="font-mono text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-leaf">Put one into practice today</span>}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {tips.map((tip) => (
              <InfoCard key={tip.number} number={tip.number} title={tip.title}>
                <p>{tip.text}</p>
              </InfoCard>
            ))}
          </div>
        </div>
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-lg bg-mist p-5 sm:flex-row sm:items-center">
          <h3 className="font-semibold text-forest">Want someone to walk you through it?</h3>
          <LinkButton to="/training" variant="secondary">Explore live training ↗</LinkButton>
        </div>
      </section>
    </>
  )
}

function AccountSafetyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Guide / Account security"
        title="Account safety checklist"
        description="Make an account harder to break into and easier to recover. Start with the email address you use to reset your other passwords."
        badge="5 min read"
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-7 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1.8fr)_minmax(240px,.8fr)] lg:px-10">
        <div className="space-y-3">
          {checklist.map(([title, description], index) => (
            <article key={title} className="flex gap-3 rounded-lg border border-line bg-white p-4">
              <span className="mt-0.5 h-fit rounded bg-mist px-2 py-1 font-mono text-[0.62rem] font-semibold text-leaf">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h2 className="font-semibold text-forest">{title}</h2>
                <p className="mt-1 text-sm leading-5 text-muted">{description}</p>
              </div>
            </article>
          ))}
          <Link className="inline-block pt-1 text-sm font-semibold text-leaf hover:underline" to="/resources">← Back to resources</Link>
        </div>
        <DarkCallout
          eyebrow="Learn with Ernie"
          title="Want help setting this up?"
          action={<LinkButton to="/book-session">Book a session ↗</LinkButton>}
        >
          Book a live Safer accounts session and work through these steps with Ernie.
        </DarkCallout>
      </section>
    </>
  )
}

export { AccountSafetyPage, ResourcesPage }
