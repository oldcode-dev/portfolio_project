import { Link } from 'react-router-dom'
import { InfoCard, LinkButton, SectionTitle } from '../components/Ui'

function SecurityGraphic() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-forest p-5 text-white shadow-sm sm:p-6">
      <div className="flex items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/70">
        <span>Tech with Ernie / signal</span>
        <span className="flex items-center gap-2 text-lime">
          <span className="size-1.5 rounded-full bg-lime" /> Online
        </span>
      </div>
      <svg
        aria-label="Abstract network security illustration"
        className="mt-4 w-full"
        fill="none"
        role="img"
        viewBox="0 0 420 300"
      >
        <defs>
          <pattern height="20" id="grid" patternUnits="userSpaceOnUse" width="20">
            <path d="M20 0H0V20" stroke="#71917E" strokeOpacity=".2" />
          </pattern>
        </defs>
        <rect fill="url(#grid)" height="300" width="420" />
        <path d="M210 36 340 102v96l-130 66-130-66v-96L210 36Z" stroke="#B6D7B3" strokeOpacity=".8" />
        <path d="m210 62 100 51v74l-100 51-100-51v-74l100-51Z" stroke="#B6D7B3" strokeDasharray="4 5" strokeOpacity=".55" />
        <path d="m210 88 68 35v50l-68 35-68-35v-50l68-35Z" stroke="#B6D7B3" strokeDasharray="3 5" strokeOpacity=".5" />
        <path d="m80 102 130 63 130-63M80 198l130-33 130 33" stroke="#B6D7B3" strokeOpacity=".35" />
        <circle cx="80" cy="102" fill="#D7FF70" r="3" />
        <circle cx="340" cy="198" fill="#D7FF70" r="3" />
        <circle cx="210" cy="36" fill="#B6D7B3" r="3" />
        <rect fill="#17382D" height="48" rx="8" stroke="#D7FF70" strokeWidth="1.5" width="64" x="178" y="141" />
        <path d="M193 158h32m-32 10h22" stroke="#D7FF70" strokeLinecap="round" strokeWidth="2" />
        <path d="M10 10h18M10 10v18m382-18h18m0 0v18M10 272v18m0 0h18m382-18v18m0 0h-18" stroke="#789785" />
      </svg>
      <div className="mt-3 flex justify-between font-mono text-[0.55rem] uppercase tracking-[0.1em] text-white/60">
        <span>01 / Support</span>
        <span>02 / Learning</span>
        <span>03 / Defense</span>
      </div>
    </div>
  )
}

const offerings = [
  {
    number: '01',
    title: 'IT support',
    text: 'Get help with laptops, Windows, Wi-Fi, printers, scanners, email, and device setup.',
    to: '/services',
    label: 'Get a quote',
  },
  {
    number: '02',
    title: 'Training sessions',
    text: 'Build confidence with friendly, hands-on sessions for you or your team.',
    to: '/training',
    label: 'View sessions',
  },
  {
    number: '03',
    title: 'Security education',
    text: 'Learn how to spot phishing, secure your accounts, and protect important files.',
    to: '/resources',
    label: 'Browse resources',
  },
  {
    number: '04',
    title: 'Professional web design',
    text: 'Get a polished, mobile-responsive website for your institution, business, or personal brand.',
    to: '/services',
    label: 'View web design',
  },
]

function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-20 lg:px-10">
        <div>
          <span className="mb-5 inline-flex rounded-full border border-line bg-mist px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-leaf">
            Remote support in Ghana
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.075em] text-forest sm:text-6xl lg:text-[4.5rem] lg:leading-[0.98]">
            Reliable tech.
            <br />
            <span className="text-leaf">Safer systems.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base">
            I’m Ernie, an IT Support Specialist, Web Developer, and aspiring
            cybersecurity analyst. I help individuals and small businesses in
            Ghana fix everyday tech issues, build professional websites, and keep
            their accounts safer.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton to="/training">Explore training <span aria-hidden="true">↗</span></LinkButton>
            <LinkButton to="/request-quote" variant="quote">Request a quote</LinkButton>
          </div>
        </div>
        <SecurityGraphic />
      </section>

      <div className="bg-mist">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 text-xs sm:px-8 lg:px-10">
          <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.11em] text-leaf">Practical help for</span>
          <span>Individuals</span>
          <span>Independent businesses</span>
          <span>Small teams</span>
          <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.11em] text-leaf">Based in Ghana</span>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <SectionTitle
          eyebrow="01 / Ways to work together"
          title="What can I help you with?"
          trailing={<Link className="text-xs font-semibold text-leaf hover:underline" to="/services">Explore all services ↗</Link>}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((item) => (
            <InfoCard key={item.number} number={item.number} title={item.title}>
              <p>{item.text}</p>
              <Link className="mt-3 inline-block font-semibold text-leaf hover:underline" to={item.to}>
                {item.label} ↗
              </Link>
            </InfoCard>
          ))}
        </div>
        <div className="mt-9 grid items-center gap-5 rounded-lg bg-mist p-5 sm:p-6 md:grid-cols-[96px_minmax(0,1fr)] lg:grid-cols-[110px_minmax(0,1fr)_auto]">
          <img
            alt="Ernie, IT support specialist and web developer"
            className="aspect-square w-20 rounded-md object-cover object-top md:w-24"
            loading="lazy"
            src={`${import.meta.env.BASE_URL}ernie.png`}
          />
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">02 / Meet your specialist</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-forest">Hi, I’m Ernie.</h2>
            <p className="mt-1 max-w-xl text-sm leading-6 text-muted">
              I make tech easier to understand. I’ll explain what went wrong,
              help you fix it, and show you how to avoid the same problem next time.
            </p>
          </div>
          <LinkButton to="/about" variant="dark">More about me ↗</LinkButton>
        </div>
      </section>
    </>
  )
}

export default HomePage
