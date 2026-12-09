import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Mascot } from '../components/characters/Mascot'
import { Reveal } from '../components/motion'
import { PageHero } from '../components/ui'
import { SCAM_TYPES } from '../data/scamTypes'
import { href } from '../lib/route'

export function LibraryPage() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const list = SCAM_TYPES.filter((s) => `${s.name} ${s.oneLine} ${s.how}`.toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <PageHero eyebrow="Know them, beat them" title="Scam library" art={<Mascot mood="happy" prop="book" size={170} />}>
        The 12 most common scams in India: how they start, how to spot them, and what to do.
      </PageHero>

      <div className="container stack-lg">

      <div className="search-box">
        <Icon name="search" />
        <label htmlFor="lib-search" className="sr-only">Search scams</label>
        <input id="lib-search" type="search" placeholder="Search: KYC, loan, parcel…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="library-grid">
        {list.map((s, idx) => {
          const isOpen = open === s.id
          return (
            <Reveal key={s.id} delay={(idx % 2) * 80} className={isOpen ? 'span-all' : ''}>
            <article className={`scam${isOpen ? ' open' : ''}`}>
              <button type="button" className="scam-head" aria-expanded={isOpen} aria-controls={`scam-${s.id}`} onClick={() => setOpen(isOpen ? null : s.id)}>
                <span className="scam-emoji" aria-hidden="true">{s.emoji}</span>
                <span>
                  <strong>{s.name}</strong>
                  <span className="muted block">{s.oneLine}</span>
                </span>
                <span className="chev" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen ? (
                <div id={`scam-${s.id}`} className="scam-body">
                  <p>{s.how}</p>
                  <blockquote className="example"><span className="muted small">Example message</span>{s.example}</blockquote>
                  <div className="two-col tight">
                    <div>
                      <h4 className="bad-h"><Icon name="alert" size={16} /> Red flags</h4>
                      <ul>{s.redFlags.map((f) => <li key={f}>{f}</li>)}</ul>
                    </div>
                    <div>
                      <h4 className="good-h"><Icon name="check" size={16} /> What to do</h4>
                      <ul>{s.doThis.map((f) => <li key={f}>{f}</li>)}</ul>
                    </div>
                  </div>
                  {s.id === 'digital-arrest' ? (
                    <a className="btn danger sm" href={href('digital-arrest')}>Open the Digital Arrest guide <Icon name="arrow" size={16} /></a>
                  ) : null}
                </div>
              ) : null}
            </article>
            </Reveal>
          )
        })}
      </div>
      {!list.length ? <div className="card empty"><Mascot mood="sad" size={100} /><p>Nothing found. Try another word.</p></div> : null}
      </div>
    </>
  )
}
