import { Icon } from '../components/Icon'
import { Mascot } from '../components/characters/Mascot'
import { Reveal } from '../components/motion'
import { PageHero } from '../components/ui'

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Transparency" title="About / How it works" art={<Mascot mood="happy" size={170} className="wave" />}>
        How Scam Shield works, what it can't do, and where your data goes.
      </PageHero>

      <div className="container stack-lg">
      <div className="flow" aria-label="How a check works">
        {['Your message or screenshot', '6 rule checks (links, OTP, urgency…)', 'Gemini AI + rule hints', 'Verdict, scam type, next steps'].map((s, i, arr) => (
          <div key={s} className="flow-step">
            <span className="step-num">{i + 1}</span>
            <span>{s}</span>
            {i < arr.length - 1 ? <Icon name="arrow" className="flow-arrow" /> : null}
          </div>
        ))}
      </div>

      <Reveal>
      <div className="about-grid">
        <section className="card">
          <h2 className="h3">Rules + Gemini (hybrid)</h2>
          <p>
            First, simple rules scan your text for known tricks: shortened links, .apk files, http links, fake bank words in a
            domain, requests for OTP/PIN/CVV, and urgency words. Those findings are shown as “Quick checks” and also passed to
            Google Gemini as hints. Gemini then reads the whole message (or screenshot) and gives the verdict, scam type and advice.
          </p>
        </section>
        <section className="card">
          <h2 className="h3">Why “Report to” is fixed</h2>
          <p>
            The helpline and reporting website come from our server, not from the AI. A scammer could hide text in a message to
            trick an AI into showing a fake helpline number, so the AI is never allowed to decide this.
          </p>
        </section>
        <section className="card">
          <h2 className="h3">Limits of AI</h2>
          <p>
            AI can be wrong. A “Safe” result is not a guarantee, and a “Scam” result may sometimes be a real message. When money
            or personal details are involved, verify through the official app or website, or call the number printed on your
            bank card. Never share OTP, PIN or CVV. Call <strong>1930</strong> if you have been cheated.
          </p>
        </section>
        <section className="card">
          <h2 className="h3">Privacy</h2>
          <ul className="plain">
            <li>Messages and screenshots are sent to Gemini for analysis only. Our server does not store or log them.</li>
            <li>“Recent checks” lives in your browser and keeps only results, not your original message.</li>
            <li>The complaint letter and golden-hour checklist never leave your browser.</li>
          </ul>
        </section>
      </div>
      </Reveal>
      </div>
    </>
  )
}
