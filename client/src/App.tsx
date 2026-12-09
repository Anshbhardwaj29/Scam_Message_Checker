import { useEffect, useState } from 'react'
import './App.css'
import './characters.css'
import { Icon } from './components/Icon'
import { href, NAV, useRoute, type Route } from './lib/route'
import { AboutPage } from './pages/AboutPage'
import { CheckPage } from './pages/CheckPage'
import { DigitalArrestPage } from './pages/DigitalArrestPage'
import { HelplinesPage } from './pages/HelplinesPage'
import { HelpPage } from './pages/HelpPage'
import { HomePage } from './pages/HomePage'
import { LibraryPage } from './pages/LibraryPage'
import { QuizPage } from './pages/QuizPage'

const PAGES: Record<Route, () => React.JSX.Element> = {
  home: HomePage,
  check: CheckPage,
  'digital-arrest': DigitalArrestPage,
  help: HelpPage,
  helplines: HelplinesPage,
  library: LibraryPage,
  quiz: QuizPage,
  about: AboutPage,
}

const TOP_LINKS: Route[] = ['check', 'digital-arrest', 'help', 'helplines', 'library', 'quiz']

function Brand() {
  return (
    <a className="brand" href={href('home')} aria-label="Scam Shield home">
      <span className="brand-mark"><Icon name="shield" size={20} /></span>
      <span className="brand-name">Scam<span>Shield</span></span>
    </a>
  )
}

function App() {
  const route = useRoute()
  const Page = PAGES[route]
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Clicking a link to the page you're already on: scroll to top so the link visibly "works".
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a')
      if (a && a.getAttribute('href') === window.location.hash) window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <Brand />
          <nav aria-label="Main" className="nav-links">
            {TOP_LINKS.map((id) => {
              const n = NAV.find((x) => x.id === id)!
              return (
                <a key={id} href={href(id)} className={route === id ? 'active' : ''} aria-current={route === id ? 'page' : undefined}>
                  {n.label}
                </a>
              )
            })}
          </nav>
          <div className="nav-cta">
            <a className="btn danger sm sos" href="tel:1930"><span className="sos-dot" aria-hidden="true" /> Call 1930</a>
            <a className="btn primary sm hide-sm" href={href('check')}>Check a message</a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <Icon name={menuOpen ? 'x' : 'menu'} />
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
            {NAV.map((n, i) => (
              <a
                key={n.id}
                href={href(n.id)}
                className={route === n.id ? 'active' : ''}
                style={{ animationDelay: `${i * 35}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                <Icon name={n.icon} /> {n.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="main" className="content" key={route}>
        <Page />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Brand />
            <p>Free AI-powered protection from SMS, WhatsApp and call scams in India. Built for families, especially parents and grandparents.</p>
            <p className="footer-privacy"><Icon name="shield" size={14} /> Messages are not stored on our server.</p>
          </div>
          <div>
            <h2>Product</h2>
            <a href={href('check')}>Message checker</a>
            <a href={href('digital-arrest')}>Digital Arrest shield</a>
            <a href={href('quiz')}>Scam quiz</a>
          </div>
          <div>
            <h2>Help</h2>
            <a href={href('help')}>I've been scammed</a>
            <a href={href('helplines')}>Helplines</a>
            <a href={href('library')}>Scam library</a>
          </div>
          <div>
            <h2>Emergency</h2>
            <a href="tel:1930">Cyber fraud: 1930</a>
            <a href="tel:112">Emergency: 112</a>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>
          </div>
        </div>
        <p className="footer-legal">
          AI can make mistakes. Always verify through official sources. Scam Shield is not affiliated with any bank or government body. · <a href={href('about')}>About & privacy</a>
        </p>
      </footer>
    </>
  )
}

export default App
