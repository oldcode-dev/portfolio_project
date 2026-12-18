import { InfoCard, LinkButton, SectionTitle } from '../components/Ui'

const sessions = [
  {
    number: '01 / 1:1 session',
    title: 'Safer accounts',
    rate: 'GH₵350 / 45 min · Sample rate',
    description:
      'Secure the accounts you use every day, with help setting things up during the call.',
    details: 'Password managers · MFA · Recovery',
    action: 'Book this session',
    to: '/book-session',
  },
  {
    number: '02 / 1:1 session',
    title: 'Tech confidence',
    rate: 'GH₵450 / 60 min · Sample rate',
    description:
      'Get more comfortable with files, software, updates, and everyday troubleshooting.',
    details: 'Device setup · Updates · Backups',
    action: 'Ask about this session',
    to: '/book-session',
  },
  {
    number: '03 / Team workshop',
    title: 'Security basics',
    rate: 'Custom quote',
    description:
      'Help your team spot suspicious messages and agree on what to do when something feels off.',
    details: 'Phishing signs · Reporting · Safer habits',
    action: 'Request team pricing',
    to: '/request-quote',
  },
]

function TrainingPage() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-leaf">Training / Learn with Ernie</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.055em] text-forest sm:text-5xl md:text-[3.6rem]">Training sessions</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">Practical, remote training for people who want to feel more confident using and securing their tech.</p>
            </div>
            <span className="rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-leaf">Live / Remote</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <SectionTitle eyebrow="03 ways to learn" title="Find the right session" />
        <div className="grid gap-4 md:grid-cols-3">
          {sessions.map((session) => (
            <InfoCard
              key={session.title}
              number={session.number}
              title={session.title}
              footer={
                <>
                  <p className="text-xs leading-5 text-muted">{session.details}</p>
                  <div className="mt-3">
                    <LinkButton to={session.to} variant={session.to === '/request-quote' ? 'quote' : 'primary'}>{session.action} ↗</LinkButton>
                  </div>
                </>
              }
            >
              <p className="font-semibold text-leaf">{session.rate}</p>
              <p className="mt-2">{session.description}</p>
            </InfoCard>
          ))}
        </div>
        <div className="mt-8 grid gap-5 rounded-lg bg-mist p-5 sm:grid-cols-3 sm:p-6">
          {[
            ['01', 'Pick a topic', 'Choose a session or ask for a custom workshop.'],
            ['02', 'Request a time', 'Share a time that works and what you want to learn.'],
            ['03', 'Get confirmation', 'Ernie will confirm availability and share the call link.'],
          ].map(([number, title, description]) => (
            <div key={number}>
              <p className="font-mono text-[0.62rem] font-semibold text-leaf">{number}</p>
              <h3 className="mt-1 font-semibold text-forest">{title}</h3>
              <p className="mt-1 text-sm leading-5 text-muted">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default TrainingPage
