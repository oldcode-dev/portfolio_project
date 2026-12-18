import { LinkButton, InfoCard } from '../components/Ui'

const approach = [
  {
    number: '01',
    title: 'Practical support',
    text: 'I start by finding out what changed, what’s affected, and what you’ve already tried.',
  },
  {
    number: '02',
    title: 'Patient training',
    text: 'We work through the steps together, at a pace that suits you, so you can repeat them on your own.',
  },
  {
    number: '03',
    title: 'Safer habits',
    text: 'I’m building my skills in defensive cybersecurity and bring that mindset to everyday account and device care.',
  },
]

function AboutPage() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-[1fr_.72fr] lg:px-10">
          <div>
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-leaf">About / Tech with Ernie</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-forest sm:text-6xl">
              Hi, I’m <span className="text-leaf">Ernie.</span>
            </h1>
            <p className="mt-3 font-semibold text-forest">IT Support Specialist · Web Developer · Aspiring cybersecurity analyst</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              I help individuals and small businesses in Ghana solve everyday
              tech problems. I’ll explain what went wrong in plain language and
              leave you with steps you can use long after our session.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <LinkButton to="/services">Explore services ↗</LinkButton>
              <LinkButton to="/training" variant="secondary">Browse training</LinkButton>
            </div>
          </div>
          <figure className="rounded-lg border border-line bg-white p-2">
            <img
              alt="Ernie, IT support specialist and web developer in Ghana"
              className="aspect-[4/3] w-full rounded-md object-cover object-top"
              loading="lazy"
              src={`${import.meta.env.BASE_URL}ernie.png`}
            />
            <figcaption className="flex justify-between px-1 pt-2 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-leaf">
              <span>Ernie / Tech support</span>
              <span>Ghana</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12 lg:px-10">
        <p className="mb-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">My approach</p>
        <h2 className="mb-5 text-2xl font-semibold tracking-[-0.04em] text-forest sm:text-3xl">Fix the issue. Understand the fix.</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {approach.map((item) => (
            <InfoCard key={item.number} number={item.number} title={item.title}>
              <p>{item.text}</p>
            </InfoCard>
          ))}
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg bg-forest p-5 text-white sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-lime">Let’s work together</p>
            <h2 className="mt-1 text-xl font-semibold">What do you need help with?</h2>
          </div>
          <LinkButton to="/request-quote" variant="quote">Request a quote ↗</LinkButton>
        </div>
        <div className="mt-6 grid gap-4 rounded-lg border border-line bg-white p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">Contact details</p>
            <h2 className="mt-2 text-xl font-semibold text-forest">Get in touch</h2>
            <dl className="mt-3 space-y-2 text-sm text-muted">
              <div>
                <dt className="font-semibold text-forest">Email</dt>
                <dd><a className="hover:text-leaf hover:underline" href="mailto:techwithernie@gmail.com">techwithernie@gmail.com</a></dd>
              </div>
              <div>
                <dt className="font-semibold text-forest">WhatsApp</dt>
                <dd><a className="hover:text-leaf hover:underline" href="https://wa.me/233559190685" rel="noreferrer" target="_blank">0559190685</a></dd>
              </div>
              <div>
                <dt className="font-semibold text-forest">Location</dt>
                <dd>Ghana</dd>
              </div>
            </dl>
          </div>
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">Availability</p>
            <h2 className="mt-2 text-xl font-semibold text-forest">Working hours</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Sunday to Friday, 9:00 AM–4:00 PM GMT.</p>
            <p className="mt-1 text-sm text-muted">Saturday: unavailable.</p>
            <nav aria-label="Social media" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-leaf">
              <a className="hover:underline" href="https://x.com/frimpong_sika" rel="noreferrer" target="_blank">X</a>
              <a className="hover:underline" href="https://www.linkedin.com/in/frimpong-sika" rel="noreferrer" target="_blank">LinkedIn</a>
              <a className="hover:underline" href="https://www.tiktok.com/@tech_with_ernie" rel="noreferrer" target="_blank">TikTok</a>
            </nav>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
