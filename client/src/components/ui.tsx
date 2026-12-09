import { useState, type ReactNode } from 'react'
import { Icon } from './Icon'

/** Dark gradient header used on every inner page, with an animated character on the right. */
export function PageHero({ eyebrow, title, children, art, tone = 'indigo' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; art?: ReactNode; tone?: 'indigo' | 'red' | 'green' }) {
  return (
    <header className={`page-hero tone-${tone}`}>
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />
      <div className="page-hero-text">
        {eyebrow ? <p className="eyebrow light">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {children ? <div className="lead">{children}</div> : null}
      </div>
      {art ? <div className="page-hero-art">{art}</div> : null}
    </header>
  )
}

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      setTimeout(() => setDone(false), 1500)
    } catch {
      /* clipboard blocked; user can select manually */
    }
  }
  return (
    <button type="button" className={`btn ghost sm${done ? ' copied' : ''}`} onClick={copy} aria-label={`${label}: ${text}`}>
      <Icon name={done ? 'check' : 'copy'} size={16} /> {done ? 'Copied' : label}
    </button>
  )
}

export function Callout({ tone = 'info', title, children }: { tone?: 'info' | 'danger' | 'warn' | 'success'; title?: string; children: ReactNode }) {
  const icon = tone === 'success' ? 'check' : tone === 'info' ? 'info' : 'alert'
  return (
    <div className={`callout ${tone}`} role={tone === 'danger' ? 'alert' : undefined}>
      <span className="callout-icon"><Icon name={icon} /></span>
      <div>
        {title ? <strong>{title}</strong> : null}
        <div>{children}</div>
      </div>
    </div>
  )
}
