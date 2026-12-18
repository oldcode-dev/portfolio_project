import { InfoCard, LinkButton, SectionTitle } from '../components/Ui'

const services = [
  {
    title: 'IT troubleshooting & setup',
    description:
      'Help with slow or faulty laptops, Windows issues, updates, drivers, clean reinstalls, and USB or network printers and scanners.',
    details: 'Devices · Windows · Printers',
  },
  {
    title: 'Wi-Fi & internet support',
    description:
      'Router setup, weak coverage, connection drops, and fibre or 4G/5G troubleshooting. I’ll help separate device issues from ISP issues.',
    details: 'Routers · Home & office Wi-Fi',
  },
  {
    title: 'Email & business software',
    description:
      'Set up business email and shared folders in Microsoft 365 or Google Workspace, plus WhatsApp Business profiles and catalogues.',
    details: 'Email · Collaboration',
  },
  {
    title: 'Backup & file transfer',
    description:
      'Move files to a new device, set up cloud or external-drive backups, and test that important files can actually be restored.',
    details: 'File migration · Backups',
  },
  {
    title: 'Account & device protection',
    description:
      'Set up antivirus, MFA, password managers and safer device settings, and learn to recognise phishing and Mobile Money scams.',
    details: 'Antivirus · Accounts · Scam awareness',
  },
  {
    title: 'Virus removal',
    description:
      'Diagnose suspected malware, remove harmful software where possible, and help secure accounts and backups after a compromise.',
    details: 'Malware diagnosis · Cleanup · Recovery',
  },
  {
    title: 'Professional web design',
    description:
      'Professional, mobile-responsive websites for institutions, businesses, and individuals, with clear content, contact options, and SEO essentials.',
    details: 'Institutions · Businesses · Individuals',
  },
]

function ServicesPage() {
  return (
    <>
      <section className="bg-forest text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-center lg:px-10">
          <div>
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-lime">Services / IT support in Ghana</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.06em] sm:text-6xl sm:leading-[1.02]">
              Tech support,
              <br />
              <span className="text-lime">without the jargon.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/70">
              From slow laptops and unreliable Wi-Fi to printers, malware
              cleanup, and professional websites.
            </p>
            <div className="mt-5"><LinkButton to="/request-quote" variant="quote">Request a quote ↗</LinkButton></div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-5">
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-lime">Support at a glance</p>
            <ol className="mt-3 space-y-3 border-t border-white/10 pt-3 text-sm text-white/90">
              <li><span className="mr-3 font-mono text-[0.65rem] text-lime">01</span>Home & personal devices</li>
              <li><span className="mr-3 font-mono text-[0.65rem] text-lime">02</span>Small business tech</li>
              <li><span className="mr-3 font-mono text-[0.65rem] text-lime">03</span>Security cleanup & website design</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <SectionTitle eyebrow="07 service areas" title="What I can help with" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <InfoCard
              key={service.title}
              number={String(index + 1).padStart(2, '0')}
              title={service.title}
              footer={<span className="font-mono text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-leaf">{service.details}</span>}
            >
              <p>{service.description}</p>
            </InfoCard>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-lg bg-mist p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-leaf">How to get help</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-forest">Tell me what’s not working.</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">Share your device, the issue, and your location. I’ll let you know whether remote help makes sense and agree the scope and cost before work begins.</p>
          </div>
          <LinkButton to="/request-quote" variant="quote">Request a quote ↗</LinkButton>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
