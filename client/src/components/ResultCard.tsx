import { useEffect, useState } from 'react'
import { Mascot } from './characters/Mascot'
import { Confetti } from './motion'
import { speak, speechSupported, stopSpeaking, whatsappShareUrl } from '../lib/share'
import type { CheckResult, Language } from '../types'

const ICON = { Scam: '⛔', Suspicious: '⚠️', Safe: '✅' } as const
const MOOD = { Scam: 'alert', Suspicious: 'thinking', Safe: 'cheer' } as const
const HEADLINE = {
  Scam: 'Stop! This looks like a scam.',
  Suspicious: 'Be careful. Something feels off.',
  Safe: 'Looks safe. Nice!',
} as const

export function ResultCard({ result, language }: { result: CheckResult; language: Language }) {
  const [speaking, setSpeaking] = useState(false)

  // The card is remounted (via key) for each new result, so unmount = stop reading.
  useEffect(() => () => stopSpeaking(), [])

  function toggleSpeech() {
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    const text = [result.summary, ...result.what_to_do].filter(Boolean).join('. ')
    setSpeaking(true)
    speak(text, language === 'hi' ? 'hi-IN' : 'en-IN', () => setSpeaking(false))
  }

  const showType = result.scam_type && result.scam_type !== 'None'

  return (
    <section className={`card result verdict-${result.verdict.toLowerCase()}`} aria-live="polite" aria-label="Result">
      {result.verdict === 'Safe' ? <Confetti /> : null}
      <div className="result-hero">
        <Mascot mood={MOOD[result.verdict]} size={96} />
        <p className="result-headline">{HEADLINE[result.verdict]}</p>
      </div>
      <header className="result-head">
        <h2>
          <span aria-hidden="true">{ICON[result.verdict]}</span> {result.verdict}
        </h2>
        {showType ? <span className="badge">{result.scam_type}</span> : null}
        <span className="confidence">{result.confidence}% confidence</span>
      </header>

      {result.summary ? <p className="summary">{result.summary}</p> : null}

      <div className="actions">
        {speechSupported ? (
          <button type="button" className="btn secondary" onClick={toggleSpeech} aria-pressed={speaking}>
            {speaking ? '⏹ Stop' : '🔊 Read aloud'}
          </button>
        ) : null}
        <a className="btn whatsapp" href={whatsappShareUrl(result)} target="_blank" rel="noopener noreferrer">
          Warn family on WhatsApp
        </a>
      </div>

      {result.red_flags.length ? (
        <>
          <h3>Red flags</h3>
          <ul>{result.red_flags.map((f) => <li key={f}>{f}</li>)}</ul>
        </>
      ) : null}

      <h3>What to do</h3>
      <ul>{result.what_to_do.map((s) => <li key={s}>{s}</li>)}</ul>

      <h3>Quick checks</h3>
      {result.quick_checks.length ? (
        <ul className="checklist">
          {result.quick_checks.map((c) => (
            <li key={c.label} className={c.found ? 'hit' : 'ok'}>
              <span aria-hidden="true">{c.found ? '⚠️' : '✔️'}</span>
              <span className="sr-only">{c.found ? 'Found: ' : 'Not found: '}</span>
              {c.label}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">Quick checks run on pasted text. For screenshots, the AI reads the image directly.</p>
      )}

      {result.links.length ? (
        <div className="links-warning">
          <h3>Links in this message</h3>
          <ul>
            {result.links.map((l) => (
              <li key={l}>
                <code>{l}</code> <strong>Do not open</strong>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {result.phones.length ? (
        <p className="muted">Phone numbers in message: {result.phones.join(', ')} — do not call or pay.</p>
      ) : null}

      {result.verdict !== 'Safe' ? (
        <a className="next-step" href="#/help">
          <strong>Already paid or shared your OTP?</strong>
          <span>Open the golden-hour checklist and complaint letter generator →</span>
        </a>
      ) : null}

      <h3>Report to</h3>
      <ul>{result.report_to.map((p) => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}
