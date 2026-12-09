import { HeroScene } from '../components/characters/HeroScene'
import { Mascot } from '../components/characters/Mascot'
import { Scammer } from '../components/characters/Scammer'
import { Icon } from '../components/Icon'
import { CountUp, Reveal, RotatingWord } from '../components/motion'
import { EMERGENCY, GROUPS } from '../data/helplines'
import { QUIZ } from '../data/quiz'
import { SCAM_TYPES } from '../data/scamTypes'
import { href, type Route } from '../lib/route'

const HELPLINE_COUNT = EMERGENCY.length + GROUPS.reduce((n, g) => n + g.contacts.length, 0)

const STEPS = [
  { icon: 'scan', title: 'Paste or upload', text: 'Paste any SMS, WhatsApp or email, or drop a screenshot. Works in English and Hindi.' },
  { icon: 'zap', title: 'Rules + AI analyse', text: 'Six instant rule checks catch risky links and OTP requests, then Gemini reads the whole message.' },
  { icon: 'shield', title: 'Know what to do', text: 'Get a clear verdict, the scam type, red flags and next steps. Warn your family in one tap.' },
]

const FEATURES: { to: Route; icon: string; title: string; text: string; tone?: string; wide?: boolean }[] = [
  { to: 'check', icon: 'scan', title: 'AI message & screenshot checker', text: 'Verdict, scam type, red flags, read-aloud and one-tap WhatsApp warning for your family.', wide: true },
  { to: 'digital-arrest', icon: 'siren', title: 'Digital Arrest shield', text: 'Live call checker, the scammer’s script, and what to do while the call is still on.', tone: 'red' },
  { to: 'help', icon: 'lifebuoy', title: 'Golden-hour recovery', text: 'Step-by-step checklist and auto-written complaint letters for the portal, bank and police.', tone: 'green' },
  { to: 'helplines', icon: 'phone', title: `${HELPLINE_COUNT} helplines`, text: 'Cyber cell, RBI, banks and UPI apps. Tap to call, with official links to verify.' },
  { to: 'quiz', icon: 'quiz', title: 'Real or Fake? quiz', text: 'Train your eye (and your parents’) with realistic messages.' },
]

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
          <span className="grid-lines" />
        </div>
        <div className="hero-inner">
          <div className="hero-text">
            <span className="pill"><Icon name="sparkle" size={14} /> AI-powered scam protection for India</span>
            <h1>Spot the scam<br />before it costs you.</h1>
            <p className="hero-rotate">
              Protection from <RotatingWord words={['digital arrest', 'fake KYC', 'UPI refund', 'job task', 'loan app', 'lottery']} /> scams
            </p>
            <p className="hero-lead">
              Scam Shield checks suspicious messages in seconds, guides you through a live digital arrest call, and helps you
              report fraud the moment it happens.
            </p>
            <div className="hero-actions">
              <a className="btn primary lg glow" href={href('check')}><Icon name="scan" /> Check a message, it's free</a>
              <a className="btn glass lg" href={href('help')}><Icon name="lifebuoy" /> I've been scammed</a>
            </div>
            <ul className="trust">
              <li><Icon name="check" size={16} /> No sign-up</li>
              <li><Icon name="lock" size={16} /> Messages never stored</li>
              <li><Icon name="users" size={16} /> English & हिन्दी</li>
            </ul>
          </div>
          <HeroScene />
        </div>
      </section>

      <div className="marquee" aria-label="Scam types we detect">
        <div className="marquee-track">
          {[...SCAM_TYPES, ...SCAM_TYPES].map((s, i) => (
            <span key={i} aria-hidden={i >= SCAM_TYPES.length}>{s.emoji} {s.name}</span>
          ))}
        </div>
      </div>

      <div className="container stack-xl">
        <Reveal>
          <section className="stats" aria-label="Scam Shield in numbers">
            <div><strong><CountUp to={SCAM_TYPES.length} /></strong><span>scam types explained</span></div>
            <div><strong><CountUp to={6} /></strong><span>instant rule checks</span></div>
            <div><strong><CountUp to={HELPLINE_COUNT} /></strong><span>helplines, one tap away</span></div>
            <div><strong><CountUp to={QUIZ.length} /></strong><span>practice messages</span></div>
          </section>
        </Reveal>

        <section aria-labelledby="how-title">
          <Reveal>
            <p className="eyebrow center">How it works</p>
            <h2 id="how-title" className="display center">Three steps. About five seconds.</h2>
          </Reveal>
          <div className="how-grid">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="how-card">
                  <span className="how-num">0{i + 1}</span>
                  <span className="how-icon"><Icon name={s.icon} size={26} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="features-title">
          <Reveal>
            <p className="eyebrow center">Everything in one place</p>
            <h2 id="features-title" className="display center">Before, during and after a scam.</h2>
          </Reveal>
          <div className="bento">
            {FEATURES.map((f, i) => (
              <Reveal key={f.to} delay={i * 80} className={f.wide ? 'span-2' : ''}>
                <a className={`bento-card ${f.tone ?? ''}`} href={href(f.to)}>
                  <span className="feature-icon"><Icon name={f.icon} size={24} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <span className="feature-go">Open <Icon name="arrow" size={16} /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <section className="band band-red" aria-labelledby="da-title">
            <div className="band-art"><Scammer variant="cop" busted size={170} /></div>
            <div>
              <p className="eyebrow light">India's fastest-growing scam</p>
              <h2 id="da-title" className="display light">“Digital arrest” does not exist.</h2>
              <p>
                No police, CBI, ED or customs officer will ever arrest you on a video call or ask you to transfer money for
                “verification”. If it's happening right now, hang up.
              </p>
              <div className="hero-actions">
                <a className="btn white lg" href={href('digital-arrest')}>What to do on the call <Icon name="arrow" size={18} /></a>
                <a className="btn glass lg" href="tel:1930"><Icon name="phone" /> Call 1930</a>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="band band-indigo" aria-labelledby="quiz-title">
            <div>
              <p className="eyebrow light">60-second challenge</p>
              <h2 id="quiz-title" className="display light">Can you spot the scam?</h2>
              <p>Ten real-style messages. Most people get at least two wrong. Play it, then challenge your family group.</p>
              <a className="btn white lg" href={href('quiz')}>Take the quiz <Icon name="arrow" size={18} /></a>
            </div>
            <div className="band-art"><Mascot mood="cheer" prop="trophy" size={170} /></div>
          </section>
        </Reveal>

        <Reveal>
          <section className="final-cta">
            <Mascot mood="thinking" prop="magnifier" size={120} />
            <h2 className="display">Got a suspicious message right now?</h2>
            <p className="muted">Paste it in. You'll know in seconds, and nothing is saved on our server.</p>
            <a className="btn primary lg glow" href={href('check')}><Icon name="scan" /> Check it now</a>
          </section>
        </Reveal>
      </div>
    </>
  )
}
