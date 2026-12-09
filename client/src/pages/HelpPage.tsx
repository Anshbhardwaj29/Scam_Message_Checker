import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Mascot } from '../components/characters/Mascot'
import { Confetti, Reveal } from '../components/motion'
import { Callout, CopyButton, PageHero } from '../components/ui'
import { href } from '../lib/route'

const CHECK_KEY = 'scam-checker-golden-hour-v1'

const GOLDEN = [
  { id: 'call', t: 'Call 1930', d: 'The sooner the better. They alert banks to put a hold on the money.', action: { label: 'Call 1930', href: 'tel:1930' } },
  { id: 'bank', t: 'Call your bank and block your card, UPI and net banking', d: 'Use the number on the back of your card or on the Helplines page.', action: { label: 'Bank numbers', href: href('helplines') } },
  { id: 'portal', t: 'File a complaint on cybercrime.gov.in', d: 'Choose "Report Financial Fraud". Save the acknowledgement number.', action: { label: 'Open portal', href: 'https://cybercrime.gov.in' } },
  { id: 'evidence', t: 'Save the evidence', d: "Screenshots, the scammer's number, UPI ID, transaction ID / UTR and bank SMS. Don't delete the chat." },
  { id: 'passwords', t: 'Change your passwords and PINs', d: 'Net banking, UPI PIN and email. Uninstall any app the scammer asked you to install.' },
  { id: 'chakshu', t: "Report the scammer's number", d: 'Report the number and message on Sanchar Saathi (Chakshu).', action: { label: 'Sanchar Saathi', href: 'https://sancharsaathi.gov.in' } },
  { id: 'police', t: 'If needed, give a written complaint at your police station', d: 'Print the letter below and take it with you. Always ask for a stamped receiving copy.' },
]

const FRAUD_TYPES = ['Digital Arrest', 'UPI/Refund', 'Fake KYC/Bank', 'Job/Task', 'Investment', 'Loan App', 'Lottery/Prize', 'Fake customer care', 'Sextortion', 'Other']

type Form = {
  name: string
  phone: string
  address: string
  date: string
  type: string
  amount: string
  bank: string
  txns: string
  scammer: string
  story: string
}

const EMPTY: Form = { name: '', phone: '', address: '', date: '', type: 'Digital Arrest', amount: '', bank: '', txns: '', scammer: '', story: '' }

function loadChecks(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(CHECK_KEY) || '{}') || {}
  } catch {
    return {}
  }
}

function buildLetters(f: Form) {
  const v = (x: string, fallback = '[fill]') => x.trim() || fallback
  const when = f.date ? new Date(f.date).toLocaleString('en-IN') : '[date & time]'
  const facts = `Type of fraud: ${v(f.type)}
Date & time: ${when}
Amount lost: ₹${v(f.amount, '0')}
My bank / app: ${v(f.bank)}
Transaction IDs / UTR: ${v(f.txns)}
Scammer's phone / UPI ID / website: ${v(f.scammer)}

What happened:
${v(f.story, '[describe in your words]')}`

  const portal = `${facts}

I request you to block the scammer's accounts/numbers and freeze the amount I lost.
Name: ${v(f.name)} | Mobile: ${v(f.phone)}`

  const bank = `To,
The Branch Manager / Customer Care,
${v(f.bank, '[Bank name]')}

Subject: Unauthorised / fraudulent transaction – request to block and reverse

Sir/Madam,
I was the victim of a cyber fraud. I did not knowingly authorise these transactions. Details:

${facts}

Please (1) block my card / UPI / net banking immediately, (2) raise a dispute and request the beneficiary bank to put a lien/hold on the amount, and (3) share the complaint reference number. I have also reported this on the National Cyber Crime Helpline 1930 / cybercrime.gov.in.

As per RBI guidelines on limiting customer liability, I am reporting this promptly.

${v(f.name)}
Mobile: ${v(f.phone)}`

  const police = `To,
The Station House Officer,
[Police station name]

Subject: Complaint regarding cyber fraud

Sir/Madam,
I, ${v(f.name)}, resident of ${v(f.address, '[address]')}, wish to report a cyber fraud committed against me.

${facts}

I request you to register my complaint / FIR and take necessary action. Copies of screenshots and bank statements are attached.

Signature: ____________
Name: ${v(f.name)}
Mobile: ${v(f.phone)}
Date: ${new Date().toLocaleDateString('en-IN')}`

  return { portal, bank, police }
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

export function HelpPage() {
  const [done, setDone] = useState<Record<string, boolean>>(loadChecks)
  const [form, setForm] = useState<Form>(EMPTY)
  const [tab, setTab] = useState<'portal' | 'bank' | 'police'>('portal')

  function toggle(id: string) {
    const next = { ...done, [id]: !done[id] }
    setDone(next)
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify(next))
    } catch {
      /* optional */
    }
  }

  const progress = GOLDEN.filter((g) => done[g.id]).length
  const letters = buildLetters(form)
  const letter = letters[tab]
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value })

  return (
    <>
      <PageHero tone="green" eyebrow="End-to-end recovery" title="Been scammed? Don't panic. Act fast." art={<Mascot mood="happy" prop="lifebuoy" size={170} />}>
        The first hour matters most (the "golden hour"). Work through the steps below, then generate your complaint letters.
      </PageHero>

      <div className="container stack-lg">

      <section className="golden" aria-labelledby="golden-title">
        {progress === GOLDEN.length ? <Confetti /> : null}
        <div className="golden-head">
          <div>
            <h2 id="golden-title" className="h3">Golden hour checklist</h2>
            <p className="muted">{progress === GOLDEN.length ? 'All done. You did everything right. 💪' : 'Your progress is saved in this browser only.'}</p>
          </div>
          <div className="ring" style={{ ['--p' as string]: `${(progress / GOLDEN.length) * 100}` }} aria-label={`${progress} of ${GOLDEN.length} done`}>
            <span>{progress}/{GOLDEN.length}</span>
          </div>
        </div>
        <ol className="golden-list">
          {GOLDEN.map((g, i) => (
            <li key={g.id} className={done[g.id] ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={!!done[g.id]} onChange={() => toggle(g.id)} />
                <span className="step-num">{i + 1}</span>
                <span><strong>{g.t}</strong><span className="muted block">{g.d}</span></span>
              </label>
              {g.action ? (
                <a
                  className={`btn sm ${i === 0 ? 'danger' : 'secondary'}`}
                  href={g.action.href}
                  {...(g.action.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {g.action.label}
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <Reveal>
      <section className="card" aria-labelledby="letter-title">
        <h2 id="letter-title" className="h3">Complaint letter generator</h2>
        <p className="muted">
          Fill in the details and your letters write themselves. <strong>Everything stays in your browser</strong>; nothing is sent to our server.
        </p>

        <div className="form-grid">
          <label className="field">Your name<input value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label className="field">Mobile number<input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></label>
          <label className="field">Type of fraud
            <select value={form.type} onChange={set('type')}>
              {FRAUD_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="field">When did it happen?<input type="datetime-local" value={form.date} onChange={set('date')} /></label>
          <label className="field">Amount lost (₹)<input value={form.amount} onChange={set('amount')} inputMode="numeric" /></label>
          <label className="field">Your bank / app<input value={form.bank} onChange={set('bank')} placeholder="e.g. SBI, PhonePe" /></label>
          <label className="field wide">Transaction IDs / UTR (one per line)<textarea rows={2} value={form.txns} onChange={set('txns')} /></label>
          <label className="field wide">Scammer's number / UPI ID / website<textarea rows={2} value={form.scammer} onChange={set('scammer')} /></label>
          <label className="field wide">Your address (for the police letter)<input value={form.address} onChange={set('address')} autoComplete="street-address" /></label>
          <label className="field wide">What happened? In your own words<textarea rows={4} value={form.story} onChange={set('story')} placeholder="Which number called, what they said, how many times you paid…" /></label>
        </div>

        <div className="tabs" role="tablist" aria-label="Letter type">
          {([
            ['portal', 'Cyber portal / 1930'],
            ['bank', 'Letter to bank'],
            ['police', 'Police complaint'],
          ] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
        <pre className="letter" tabIndex={0} aria-label="Generated letter">{letter}</pre>
        <div className="actions">
          <CopyButton text={letter} label="Copy letter" />
          <button type="button" className="btn ghost sm" onClick={() => download(`complaint-${tab}.txt`, letter)}>
            <Icon name="download" size={16} /> Download
          </button>
          <button type="button" className="btn ghost sm" onClick={() => window.print()}>
            <Icon name="print" size={16} /> Print
          </button>
          <button type="button" className="link-button" onClick={() => setForm(EMPTY)}>Clear form</button>
        </div>
      </section>
      </Reveal>

      <div className="two-col">
        <Callout tone="info" title="What happens after you complain?">
          <ul className="plain">
            <li>The portal gives you an acknowledgement number. Keep it safe.</li>
            <li>If money was frozen, it is usually released after a police or court order. This takes time.</li>
            <li>If your bank doesn't respond within 30 days, complain to the RBI (cms.rbi.org.in / 14448).</li>
          </ul>
        </Callout>
        <Callout tone="danger" title="Watch out for recovery scams">
          People who promise to “recover your money” after a fraud are often scammers too. Never pay an upfront fee to a
          “recovery agent” or “cyber lawyer”.
        </Callout>
      </div>

      <p className="muted center">
        Need more numbers? See the <a href={href('helplines')}>Helplines page</a>.
      </p>
      </div>
    </>
  )
}
