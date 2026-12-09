import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { Mascot } from '../components/characters/Mascot'
import { Reveal } from '../components/motion'
import { Callout, CopyButton, PageHero } from '../components/ui'
import { EMERGENCY, GROUPS, LAST_VERIFIED, telHref, type Contact } from '../data/helplines'

function matches(c: Contact, q: string) {
  if (!q) return true
  const hay = [c.name, c.note, ...(c.phones ?? []), c.email, ...(c.tags ?? [])].join(' ').toLowerCase()
  return hay.includes(q.toLowerCase())
}

function ContactCard({ c }: { c: Contact }) {
  return (
    <article className="contact">
      <h3>{c.name}</h3>
      {c.note ? <p className="muted">{c.note}</p> : null}
      <div className="contact-lines">
        {c.phones?.map((p) => (
          <div key={p} className="contact-line">
            <a className="phone-link" href={telHref(p)}><Icon name="phone" size={16} /> {p}</a>
            <CopyButton text={p} />
          </div>
        ))}
        {c.whatsapp ? (
          <div className="contact-line">
            <a className="phone-link wa" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={16} /> WhatsApp +{c.whatsapp}
            </a>
          </div>
        ) : null}
        {c.email ? (
          <div className="contact-line">
            <a className="phone-link" href={`mailto:${c.email}`}><Icon name="mail" size={16} /> {c.email}</a>
            <CopyButton text={c.email} />
          </div>
        ) : null}
      </div>
      {c.website ? (
        <a className="verify" href={c.website} target="_blank" rel="noopener noreferrer">
          Verify on official site <Icon name="external" size={14} />
        </a>
      ) : null}
    </article>
  )
}

export function HelplinesPage() {
  const [q, setQ] = useState('')
  const groups = useMemo(
    () => GROUPS.map((g) => ({ ...g, contacts: g.contacts.filter((c) => matches(c, q)) })).filter((g) => g.contacts.length),
    [q],
  )

  return (
    <>
      <PageHero eyebrow="One tap to call" title="Helplines & complaint portals" art={<Mascot mood="happy" prop="phone" size={170} />}>
        Government portals, bank customer care and UPI apps, each with a link to the official website so you can verify.
      </PageHero>

      <div className="container stack-lg">

      <div className="emergency-grid">
        {EMERGENCY.map((e) => (
          <a key={e.name} className="emergency" href={telHref(e.phones![0])}>
            <span className="big-num">{e.phones![0]}</span>
            <span>
              <strong>{e.name}</strong>
              <span className="block">{e.note}</span>
            </span>
          </a>
        ))}
      </div>

      <Callout tone="warn" title="Beware of fake customer care numbers">
        Never take a customer care number from Google, Facebook or Maps; scammers post fake ones there. Use only the number on
        the back of your card or in your bank's official app or website. No bank will ask for your OTP or PIN, or ask you to install AnyDesk.
      </Callout>

      <div className="search-box">
        <Icon name="search" />
        <label htmlFor="hl-search" className="sr-only">Search helplines</label>
        <input id="hl-search" type="search" placeholder="Search: SBI, UPI, Aadhaar, investment…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {groups.length ? (
        groups.map((g) => (
          <Reveal key={g.id}>
          <section aria-labelledby={`g-${g.id}`}>
            <h2 id={`g-${g.id}`} className="section-title">{g.title}</h2>
            <p className="muted section-sub">{g.subtitle}</p>
            <div className="contact-grid">
              {g.contacts.map((c) => <ContactCard key={c.name} c={c} />)}
            </div>
          </section>
          </Reveal>
        ))
      ) : (
        <div className="card empty"><Mascot mood="sad" size={100} /><p>Nothing found for “{q}”. Remember, 1930 works for every kind of cyber fraud.</p></div>
      )}

      <Callout tone="info" title="Is there a WhatsApp number for cyber crime complaints?">
        There is no national WhatsApp number for cyber crime complaints. Report only by calling <strong>1930</strong> or on{' '}
        <strong>cybercrime.gov.in</strong>. People messaging you on WhatsApp as the “cyber cell” are often scammers. You can report
        fraud numbers on Sanchar Saathi (Chakshu).
      </Callout>
      <p className="muted small">Numbers were cross-checked against official websites in {LAST_VERIFIED} and can change. Confirm on the official website before calling. Indian banks are moving to secure “.bank.in” web addresses; links here use them where available.</p>
      </div>
    </>
  )
}
