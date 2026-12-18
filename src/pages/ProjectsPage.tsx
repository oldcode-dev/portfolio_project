import { LinkButton, PageIntro, SectionTitle } from '../components/Ui'

const showcases = [
  {
    number: '01 / Web design',
    title: 'Professional websites',
    status: 'Available for projects',
    description:
      'Custom, mobile-responsive websites for institutions, businesses, and individuals. Built around clear messaging, strong presentation, and essential SEO.',
    features: ['Responsive design', 'Contact and enquiry forms', 'Search-friendly structure'],
  },
  {
    number: '02 / SaaS',
    title: 'Future SaaS applications',
    status: 'In development',
    description:
      'Purpose-built software for recurring customer needs, with simple workflows, useful dashboards, and practical subscription options.',
    features: ['User accounts', 'Web dashboards', 'Subscription-ready features'],
  },
]

function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects / Web & software"
        title="Web design and SaaS"
        description="Explore services and upcoming applications designed for institutions, businesses, and individuals."
        badge="Built for growth"
      />
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <SectionTitle
          eyebrow="What I’m building"
          title="Products and solutions"
          trailing={
            <LinkButton to="/request-quote" variant="quote">
              Request a project ↗
            </LinkButton>
          }
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {showcases.map((showcase) => (
            <article
              key={showcase.title}
              className="flex min-h-72 flex-col rounded-xl border border-line bg-white p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-leaf">
                  {showcase.number}
                </p>
                <span className="shrink-0 rounded-full border border-line bg-mist px-3 py-1 font-mono text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-leaf">
                  {showcase.status}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-forest">
                {showcase.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                {showcase.description}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-ink sm:grid-cols-2">
                {showcase.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-leaf" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <LinkButton
                  to="/request-quote"
                  variant={showcase.status === 'Available for projects' ? 'quote' : 'secondary'}
                >
                  {showcase.status === 'Available for projects'
                    ? 'Discuss your website ↗'
                    : 'Register interest ↗'}
                </LinkButton>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 rounded-lg bg-forest p-6 text-white sm:p-7">
          <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-lime">
            Future launch
          </p>
          <h2 className="mt-2 text-xl font-semibold">Have a SaaS idea or a website in mind?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
            Share your goals and target users. You can request an early conversation about a custom website or a future software product.
          </p>
        </div>
      </section>
    </>
  )
}

export default ProjectsPage
