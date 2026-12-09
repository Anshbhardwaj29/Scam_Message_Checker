import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { ResultCard } from '../components/ResultCard'
import { Mascot } from '../components/characters/Mascot'
import { PageHero } from '../components/ui'
import { addToHistory, clearHistory, loadHistory, type HistoryItem } from '../lib/history'
import { prepareImage } from '../lib/image'
import type { CheckResult, ImagePayload, Language } from '../types'

const MAX_CHARS = 5000

const SAMPLES = [
  { label: 'KYC scam', text: 'Dear customer, your SBI account will be blocked today. Update your KYC immediately: http://sbi-kyc-update.xyz/login . Share the OTP you receive.' },
  { label: 'Digital arrest', text: 'This is Mumbai Cyber Police. Drugs were found in a parcel booked in your name. You are under digital arrest. Join the video call now and do not tell anyone.' },
  { label: 'Real bank OTP', text: 'Your OTP for transaction of Rs 1,200 at ZOMATO is 482913. Do not share this OTP with anyone, including bank staff. -HDFC Bank' },
]

export function CheckPage() {
  const [message, setMessage] = useState('')
  const [image, setImage] = useState<{ payload: ImagePayload; previewUrl: string; name: string } | null>(null)
  const [language, setLanguage] = useState<Language>('en')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [resultKey, setResultKey] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory())
  const fileRef = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [result])

  function show(r: CheckResult) {
    setResult(r)
    setResultKey((k) => k + 1)
  }

  async function handleFile(file: File | undefined) {
    if (!file) return
    setError('')
    try {
      const prepared = await prepareImage(file)
      if (image) URL.revokeObjectURL(image.previewUrl)
      setImage({ ...prepared, name: file.name })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not use this image.')
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  function removeImage() {
    if (image) URL.revokeObjectURL(image.previewUrl)
    setImage(null)
  }

  async function handleCheck() {
    if (!message.trim() && !image) {
      setError('Paste a message or upload a screenshot first.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language, image: image?.payload }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
      show(data as CheckResult)
      setHistory(addToHistory(data as CheckResult))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not check this message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="AI + rules" title="Is this message a scam?" art={<Mascot mood="thinking" prop="magnifier" size={170} />}>
        Paste an SMS, WhatsApp message or email, or upload a screenshot. You'll get a verdict in seconds.
      </PageHero>

      <div className="container check-layout">
        <section className="card" aria-labelledby="check-title">
          <h2 id="check-title" className="sr-only">Check a message</h2>

          <label className="field" htmlFor="message">
            Paste the message
            <textarea
              id="message"
              value={message}
              maxLength={MAX_CHARS}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste an SMS or WhatsApp message here"
              rows={7}
            />
          </label>
          <div className="row small-row">
            <div className="samples" aria-label="Try a sample message">
              <span className="muted">Try:</span>
              {SAMPLES.map((s) => (
                <button key={s.label} type="button" className="chip" onClick={() => setMessage(s.text)}>
                  {s.label}
                </button>
              ))}
            </div>
            <span className="muted">{message.length}/{MAX_CHARS}</span>
          </div>

          <div
            className={`dropzone${dragging ? ' dragging' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]) }}
          >
            {image ? (
              <div className="preview">
                <img src={image.previewUrl} alt="Screenshot you uploaded" />
                <div>
                  <p className="muted">{image.name}</p>
                  <button type="button" className="link-button" onClick={removeImage}>Remove screenshot</button>
                </div>
              </div>
            ) : (
              <>
                <label className="btn secondary" htmlFor="screenshot">
                  <Icon name="scan" size={18} /> Upload screenshot
                </label>
                <span className="muted">or drag & drop here · PNG or JPG, up to 4 MB</span>
              </>
            )}
            <input
              id="screenshot"
              ref={fileRef}
              className="file-input"
              type="file"
              accept="image/png,image/jpeg"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>

          <fieldset className="segmented">
            <legend>Answer language</legend>
            <label className={language === 'en' ? 'on' : ''}>
              <input type="radio" name="lang" checked={language === 'en'} onChange={() => setLanguage('en')} /> English
            </label>
            <label className={language === 'hi' ? 'on' : ''}>
              <input type="radio" name="lang" checked={language === 'hi'} onChange={() => setLanguage('hi')} /> हिन्दी
            </label>
          </fieldset>

          <button type="button" className="btn primary block lg" onClick={handleCheck} disabled={loading}>
            {loading ? 'Checking…' : 'Check message'}
          </button>
          <p className="privacy"><Icon name="shield" size={16} /> Messages are not stored on our server.</p>
          {error ? <p className="error" role="alert">{error}</p> : null}
        </section>

        <div className="check-side">
          <div ref={resultRef} aria-busy={loading}>
            {loading ? (
              <section className="card skeleton scanning" aria-label="Checking message">
                <div className="scan-head">
                  <Mascot mood="thinking" prop="magnifier" size={90} />
                  <div>
                    <strong>Shieldy is checking your message…</strong>
                    <p className="muted">Running rule checks, then asking the AI.</p>
                  </div>
                </div>
                <div className="scan-line" aria-hidden="true" />
                <div className="sk sk-title" />
                <div className="sk" />
                <div className="sk" />
                <div className="sk sk-short" />
                <span className="sr-only">Checking your message, please wait</span>
              </section>
            ) : null}
            {result ? <ResultCard key={resultKey} result={result} language={language} /> : null}
            {!loading && !result ? (
              <section className="card empty">
                <Mascot mood="happy" size={130} className="wave" />
                <h2 className="h3">Hi, I'm Shieldy!</h2>
                <p>Paste a message or upload a screenshot, then press <strong>Check message</strong>. I'll tell you if it's a scam.</p>
              </section>
            ) : null}
          </div>

          <section className="card" aria-labelledby="history-title">
            <div className="row">
              <h2 id="history-title" className="h3">Recent checks</h2>
              {history.length ? (
                <button type="button" className="link-button" onClick={() => setHistory(clearHistory())}>Clear</button>
              ) : null}
            </div>
            {history.length ? (
              <ul className="history">
                {history.map((h) => (
                  <li key={h.id}>
                    <button type="button" onClick={() => show(h.result)}>
                      <span className={`dot verdict-${h.result.verdict.toLowerCase()}`} aria-hidden="true" />
                      <strong>{h.result.verdict}</strong>
                      {h.result.scam_type !== 'None' ? <span className="badge small">{h.result.scam_type}</span> : null}
                      <span className="muted">{new Date(h.at).toLocaleString()}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No checks yet. Your last 10 results appear here, saved only in this browser.</p>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
