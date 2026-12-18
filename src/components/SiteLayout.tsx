import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Training', to: '/training' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resources', to: '/resources' },
  { label: 'About', to: '/about' },
]

const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Tech with Ernie — Reliable tech. Safer systems.',
    description: 'Friendly IT support, professional web design, technology training, and account safety resources from Ernie in Ghana.',
  },
  '/services': {
    title: 'IT, Antivirus and Web Design Services in Ghana | Tech with Ernie',
    description: 'Get help with laptops, Windows, Wi-Fi, antivirus, virus removal, backups, account safety, and professional web design in Ghana.',
  },
  '/training': {
    title: 'IT and Cybersecurity Training | Tech with Ernie',
    description: 'Book practical, remote technology and account security training sessions for individuals and teams.',
  },
  '/projects': {
    title: 'Web and SaaS Projects | Tech with Ernie',
    description: 'Explore professional website design services and upcoming SaaS applications for institutions, businesses, and individuals.',
  },
  '/resources': {
    title: 'Free Account and Device Security Resources | Tech with Ernie',
    description: 'Explore plain-language security tips and a free account safety checklist for better online protection.',
  },
  '/resources/account-safety-checklist': {
    title: 'Account Safety Checklist | Tech with Ernie',
    description: 'Follow five practical steps to strengthen your account security and make it easier to recover.',
  },
  '/about': {
    title: 'About Ernie | IT Support Specialist & Web Developer',
    description: 'Meet Ernie, an IT Support Specialist and Web Developer helping individuals and small businesses in Ghana.',
  },
  '/book-session': {
    title: 'Book a Training Session | Tech with Ernie',
    description: 'Request a private IT or account safety training session with Ernie.',
  },
  '/request-quote': {
    title: 'Request an IT Support Quote | Tech with Ernie',
    description: 'Describe your technology problem and request a clear, no-pressure quote from Tech with Ernie.',
  },
}

function setMeta(name: string, content: string, property = false) {
  const attribute = property ? 'property' : 'name'
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.content = content
}

function Brand() {
  return (
    <NavLink aria-label="Tech with Ernie home" className="flex shrink-0 items-center gap-2.5 font-bold tracking-tight" to="/">
      <span className="grid size-8 place-items-center rounded-lg bg-forest text-xl font-black text-lime">
        E
      </span>
      <span>Tech with Ernie</span>
    </NavLink>
  )
}

function SiteHeader() {
  const location = useLocation()
  const [mobileMenuState, setMobileMenuState] = useState({
    open: false,
    pathname: location.pathname,
  })
  const mobileMenuOpen =
    mobileMenuState.open && mobileMenuState.pathname === location.pathname
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeMobileMenu = () =>
    setMobileMenuState({ open: false, pathname: location.pathname })

  useEffect(() => {
    if (!mobileMenuOpen) return

    const previousOverflow = document.body.style.overflow
    const desktopViewport = window.matchMedia('(min-width: 640px)')
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuState({ open: false, pathname: location.pathname })
        menuButtonRef.current?.focus()
      }
    }
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuState({ open: false, pathname: location.pathname })
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    desktopViewport.addEventListener('change', closeOnDesktop)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      desktopViewport.removeEventListener('change', closeOnDesktop)
    }
  }, [location.pathname, mobileMenuOpen])

  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3.5 sm:gap-x-6 sm:px-8 lg:px-10">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-6 text-sm sm:flex"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              end={item.to === '/'}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap py-1 font-medium transition-colors hover:text-leaf ${
                  isActive ? 'text-leaf' : 'text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <NavLink
            className="ui-button ui-button-quote whitespace-nowrap rounded-md px-3 py-2.5 text-xs sm:px-4 sm:text-sm"
            to="/request-quote"
            onClick={closeMobileMenu}
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request a quote</span>
            <span aria-hidden="true">↗</span>
          </NavLink>
          <button
            ref={menuButtonRef}
            aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-10 place-items-center rounded-md border border-line text-ink transition-colors hover:bg-mist sm:hidden"
            onClick={() =>
              setMobileMenuState({
                open: !mobileMenuOpen,
                pathname: location.pathname,
              })
            }
            type="button"
          >
            {mobileMenuOpen ? (
              <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              </svg>
            ) : (
              <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-forest/40 sm:hidden"
          onClick={() => {
            closeMobileMenu()
            menuButtonRef.current?.focus()
          }}
          tabIndex={-1}
          type="button"
        />
      )}
      {mobileMenuOpen && (
        <aside
          aria-label="Mobile navigation"
          className="fixed inset-y-0 left-0 z-50 flex w-[min(20rem,85vw)] flex-col border-r border-line bg-paper p-6 shadow-xl sm:hidden"
          id="mobile-navigation"
        >
          <div className="flex items-center justify-between border-b border-line pb-5">
            <Brand />
            <button
              aria-label="Close navigation menu"
              className="grid size-10 place-items-center rounded-md text-ink transition-colors hover:bg-mist"
              onClick={() => {
                closeMobileMenu()
                menuButtonRef.current?.focus()
              }}
              type="button"
            >
              <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-1">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                end={item.to === '/'}
                to={item.to}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-mist ${
                    isActive ? 'bg-mist text-leaf' : 'text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              className="ui-button ui-button-quote mt-4 rounded-md px-4 py-3 text-center text-sm font-semibold"
              to="/request-quote"
              onClick={closeMobileMenu}
            >
              Request a quote
              <span aria-hidden="true" className="ml-2">↗</span>
            </NavLink>
          </nav>
        </aside>
      )}
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-6 sm:flex-row sm:items-center">
          <Brand />
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70">
            {navigation.slice(1).map((item) => (
              <NavLink className="hover:text-lime" key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
            <a className="hover:text-lime" href="mailto:techwithernie@gmail.com">
              Get in touch
            </a>
          </nav>
        </div>
        <div className="grid gap-4 border-b border-white/15 py-5 text-sm text-white/70 sm:grid-cols-2 lg:grid-cols-4">
          <a className="hover:text-lime" href="mailto:techwithernie@gmail.com">techwithernie@gmail.com</a>
          <a className="hover:text-lime" href="https://wa.me/233559190685" rel="noreferrer" target="_blank">WhatsApp: 0559190685</a>
          <span>Sun–Fri · 9:00 AM–4:00 PM GMT</span>
          <nav aria-label="Footer social media" className="flex gap-4">
            <a className="hover:text-lime" href="https://x.com/frimpong_sika" rel="noreferrer" target="_blank">X</a>
            <a className="hover:text-lime" href="https://www.linkedin.com/in/frimpong-sika" rel="noreferrer" target="_blank">LinkedIn</a>
            <a className="hover:text-lime" href="https://www.tiktok.com/@tech_with_ernie" rel="noreferrer" target="_blank">TikTok</a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-2 pt-5 text-xs text-white/60">
          <span>© {currentYear} Tech with Ernie</span>
          <span>techwithernie.com</span>
        </div>
      </div>
    </footer>
  )
}

function SiteLayout() {
  const location = useLocation()
  const firstLocation = useRef(true)

  useEffect(() => {
    const metadata = pageMetadata[location.pathname] ?? pageMetadata['/']
    const isConfirmation = location.pathname.includes('confirmation')
    const canonicalUrl = `https://techwithernie.com${location.pathname}`

    document.title = metadata.title
    setMeta('description', metadata.description)
    setMeta('robots', isConfirmation ? 'noindex, follow' : 'index, follow')
    setMeta('og:title', metadata.title, true)
    setMeta('og:description', metadata.description, true)
    setMeta('og:url', canonicalUrl, true)
    setMeta('twitter:title', metadata.title)
    setMeta('twitter:description', metadata.description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    if (!firstLocation.current) {
      window.requestAnimationFrame(() => {
        document.getElementById('main-content')?.focus({ preventScroll: true })
      })
    }
    firstLocation.current = false
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        className="sr-only fixed left-4 top-3 z-50 rounded-md bg-lime px-4 py-3 font-semibold text-forest focus:not-sr-only"
        href="#main-content"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main className="flex-1" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

export default SiteLayout
