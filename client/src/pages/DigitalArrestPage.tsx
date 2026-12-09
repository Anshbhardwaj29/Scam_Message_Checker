import { useState } from 'react'
import { Mascot } from '../components/characters/Mascot'
import { Scammer } from '../components/characters/Scammer'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/motion'
import { Callout, PageHero } from '../components/ui'
import { href } from '../lib/route'

const SIGNS = [
  'The caller says they are from Police, CBI, ED, NCB, Customs, TRAI or RBI',
  'They say a parcel in your name had drugs or fake passports',
  'They say your Aadhaar or SIM was used for money laundering',
  'They move you to a WhatsApp or Skype video call',
  'The video shows uniforms, a police station or a "courtroom"',
  'You are told not to hang up, to lock the room and to tell no one',
  'They send an "arrest warrant", CBI letter or RBI letter on WhatsApp',
  'They ask you to transfer money for "verification" or to a "safe RBI account"',
]

const STEPS = [
  { t: 'Hang up now', d: 'You are not breaking any law by ending the call. Block the number.' },
  { t: 'Camera off, no screen share', d: 'Leave the video call. Do not install AnyDesk, Skype or any app they ask for.' },
  { t: "Don't send a single rupee", d: 'No agency ever collects money for "verification".' },
  { t: 'Tell your family', d: 'Scammers need you isolated. Call someone you trust right away.' },
  { t: 'Report on 1930', d: 'Share the number, call time and screenshots at cybercrime.gov.in.' },
]

const TIMELINE = [
  { t: 'The first call', d: '“FedEx here, your parcel had drugs” or “TRAI: your number will be blocked in 2 hours”.' },
  { t: 'Transfer to “police”', d: 'The call is passed to a “Mumbai Cyber Crime” or “CBI officer” who reads out your Aadhaar number to scare you.' },
  { t: 'Video “court”', d: 'Uniforms, logos and a fake warrant. “You are under digital arrest. Keep your camera on.”' },
  { t: 'Hours of pressure', d: 'They keep you on the call for hours or even days, cut off from family and sleep.' },
  { t: 'The money demand', d: '“Move your savings to an RBI verification account; it will be returned in an hour.” It never is.' },
]

const LINES = [
  '17 bank accounts have been opened using your Aadhaar.',
  'Your parcel to Taiwan was seized. It contained MDMA.',
  'This is a national security case. If you tell anyone, your family will be arrested too.',
  'You are under digital arrest. If you switch off the camera, local police will come to your house.',
  'Break your FD and send it to the RBI verification account. It will be refunded in an hour.',
  'This is TRAI. Your mobile number will be disconnected in 2 hours.',
]

const MYTHS = [
  { m: 'Police can arrest you over a video call.', f: '“Digital arrest” does not exist in Indian law. Arrests happen in person, with written legal procedure.' },
  { m: 'CBI or ED send notices on WhatsApp first.', f: 'Agencies use official channels and never ask you for money.' },
  { m: 'Money sent for “verification” will come back.', f: 'There is no government “safe account”. Any money you send goes straight to the scammer.' },
  { m: 'Telling someone will make the case worse.', f: 'That is the scammer’s trick. Telling your family is the best protection you have.' },
]

export function DigitalArrestPage() {
  const [checked, setChecked] = useState<boolean[]>(() => SIGNS.map(() => false))
  const count = checked.filter(Boolean).length
  const level = count === 0 ? 'none' : count <= 1 ? 'low' : count <= 3 ? 'high' : 'critical'
  const levelText = {
    none: 'Tick anything that is happening on your call.',
    low: 'Stay alert. No real officer asks for money over the phone.',
    high: 'This looks like a digital arrest scam. Hang up.',
    critical: 'This is a digital arrest scam. Hang up now and call 1930.',
  }[level]
  const mood = level === 'none' ? 'happy' : level === 'low' ? 'thinking' : 'alert'

  const awareness = encodeURIComponent(
    '🚨 Beware of "Digital Arrest" scams!\n\nNo Police, CBI or ED officer will ever arrest you on a video call. "Digital arrest" does not exist in Indian law.\n\nIf you get such a call: hang up, send no money, tell your family.\nReport: 1930 / cybercrime.gov.in',
  )

  return (
    <>
      <PageHero
        tone="red"
        eyebrow="India's most dangerous scam"
        title={<>“Digital arrest” is <span className="strike">real</span> <span className="hl">fake.</span></>}
        art={<Scammer variant="cop" busted size={170} />}
      >
        Scammers pose as police or CBI on video calls and scare people into sending their life savings. Remember: no
        officer can arrest you over a call.
      </PageHero>

      <div className="container stack-lg">
        <section className="panic" aria-labelledby="panic-title">
          <div className="panic-head">
            <span className="pulse" aria-hidden="true" />
            <h2 id="panic-title">Is the call happening right now? Do these 5 things.</h2>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.t} style={{ animationDelay: `${i * 90}ms` }}>
                <span className="step-num">{i + 1}</span>
                <div><strong>{s.t}</strong><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
          <div className="panic-actions">
            <a className="btn white lg" href="tel:1930"><Icon name="phone" /> Call 1930</a>
            <a className="btn glass lg" href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">
              cybercrime.gov.in <Icon name="external" size={16} />
            </a>
          </div>
        </section>

        <div className="two-col">
          <Reveal>
            <section className="card" aria-labelledby="signs-title">
              <div className="card-head">
                <div>
                  <h2 id="signs-title" className="h3">Live call checker</h2>
                  <p className="muted">What is happening on your call?</p>
                </div>
                <Mascot mood={mood} size={70} />
              </div>
              <ul className="tick-list">
                {SIGNS.map((s, i) => (
                  <li key={s}>
                    <label>
                      <input
                        type="checkbox"
                        checked={checked[i]}
                        onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                      />
                      <span>{s}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className={`meter meter-${level}`} aria-live="polite">
                <div className="meter-bar"><span style={{ width: `${(count / SIGNS.length) * 100}%` }} /></div>
                <strong>{count} of {SIGNS.length} warning signs</strong>
                <p>{levelText}</p>
              </div>
            </section>
          </Reveal>

          <Reveal delay={120}>
            <section className="card" aria-labelledby="lines-title">
              <h2 id="lines-title" className="h3">What scammers actually say</h2>
              <p className="muted">Heard any of these? Hang up immediately.</p>
              <ul className="quote-list">
                {LINES.map((l, i) => <li key={l} style={{ animationDelay: `${i * 80}ms` }}>“{l}”</li>)}
              </ul>
            </section>
          </Reveal>
        </div>

        <Reveal>
          <section className="card" aria-labelledby="timeline-title">
            <h2 id="timeline-title" className="h3">How the scam unfolds</h2>
            <ol className="timeline">
              {TIMELINE.map((s) => (
                <li key={s.t}><strong>{s.t}</strong><p>{s.d}</p></li>
              ))}
            </ol>
          </section>
        </Reveal>

        <section aria-labelledby="myth-title">
          <Reveal><h2 id="myth-title" className="section-title">Myth vs fact</h2></Reveal>
          <div className="myth-grid">
            {MYTHS.map((x, i) => (
              <Reveal key={x.m} delay={i * 90}>
                <div className="myth">
                  <p className="myth-m"><Icon name="x" size={18} /> <span><b>Myth:</b> {x.m}</span></p>
                  <p className="myth-f"><Icon name="check" size={18} /> <span><b>Fact:</b> {x.f}</span></p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Callout tone="warn" title="Got a WhatsApp message from “Cyber Police”?">
          Real police don't run cases on WhatsApp or ask for money to “settle” a complaint. File complaints only on 1930 or
          cybercrime.gov.in. Treat any WhatsApp number claiming to be an “official cyber cell” as a scam.
        </Callout>

        <Reveal>
          <section className="card share-card">
            <Mascot mood="happy" prop="phone" size={90} />
            <div className="grow">
              <h2 className="h3">Protect your family</h2>
              <p className="muted">Older relatives are the most targeted. Share this warning in your family group.</p>
            </div>
            <div className="actions">
              <a className="btn whatsapp" href={`https://wa.me/?text=${awareness}`} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={18} /> Share on WhatsApp
              </a>
              <a className="btn secondary" href={href('help')}>Already lost money? <Icon name="arrow" size={16} /></a>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  )
}
