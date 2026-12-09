import { useId } from 'react'

export type Mood = 'happy' | 'alert' | 'thinking' | 'sad' | 'cheer'
export type Prop = 'none' | 'magnifier' | 'phone' | 'book' | 'lifebuoy' | 'trophy'

const BODY: Record<Mood, [string, string]> = {
  happy: ['#6366f1', '#a855f7'],
  cheer: ['#22c55e', '#0ea5e9'],
  thinking: ['#6366f1', '#0ea5e9'],
  alert: ['#f97316', '#dc2626'],
  sad: ['#64748b', '#6366f1'],
}

const MOUTH: Record<Mood, { d: string; fill?: boolean }> = {
  happy: { d: 'M84 138 Q100 154 116 138' },
  cheer: { d: 'M82 134 Q100 164 118 134 Z', fill: true },
  thinking: { d: 'M88 145 Q100 140 112 146' },
  alert: { d: 'M93 146 a7 8 0 1 0 14 0 a7 8 0 1 0 -14 0', fill: true },
  sad: { d: 'M86 150 Q100 136 114 150' },
}

function PropShape({ prop }: { prop: Prop }) {
  switch (prop) {
    case 'magnifier':
      return (
        <g className="m-prop">
          <circle cx="196" cy="132" r="15" fill="rgb(255 255 255 / 0.35)" stroke="#e0e7ff" strokeWidth="5" />
          <path d="M186 144 L176 156" stroke="#e0e7ff" strokeWidth="7" strokeLinecap="round" />
        </g>
      )
    case 'phone':
      return (
        <g className="m-prop">
          <rect x="178" y="118" width="24" height="40" rx="5" fill="#0f172a" stroke="#e0e7ff" strokeWidth="3" />
          <rect x="182" y="124" width="16" height="24" rx="2" fill="#22c55e" />
          <text x="190" y="141" fontSize="12" fontWeight="800" fill="#fff" textAnchor="middle">✓</text>
        </g>
      )
    case 'book':
      return (
        <g className="m-prop">
          <path d="M172 122 h28 v36 h-28 z" fill="#fbbf24" stroke="#fff" strokeWidth="3" />
          <path d="M186 122 v36" stroke="#b45309" strokeWidth="2" />
        </g>
      )
    case 'lifebuoy':
      return (
        <g className="m-prop">
          <circle cx="192" cy="140" r="18" fill="none" stroke="#fff" strokeWidth="9" />
          <circle cx="192" cy="140" r="18" fill="none" stroke="#ef4444" strokeWidth="9" strokeDasharray="14 14.3" />
        </g>
      )
    case 'trophy':
      return (
        <g className="m-prop">
          <path d="M178 118 h26 v10 a13 13 0 0 1 -26 0 z" fill="#facc15" stroke="#fff" strokeWidth="2" />
          <path d="M188 141 h6 v10 h-6 z M182 151 h18 v6 h-18 z" fill="#facc15" />
        </g>
      )
    default:
      return null
  }
}

/** "Shieldy": the animated shield mascot. Purely decorative. */
export function Mascot({ mood = 'happy', prop = 'none', size = 200, className = '' }: { mood?: Mood; prop?: Prop; size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  const [c1, c2] = BODY[mood]
  const mouth = MOUTH[mood]

  return (
    <svg
      className={`mascot mood-${mood} ${className}`}
      width={size}
      height={size * 1.2}
      viewBox="-10 -30 230 270"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`g${id}`}>
          <stop offset="0" stopColor={c2} stopOpacity="0.45" />
          <stop offset="1" stopColor={c2} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="m-glow" cx="100" cy="120" r="110" fill={`url(#g${id})`} />
      <ellipse className="m-shadow" cx="100" cy="232" rx="52" ry="8" fill="rgb(15 23 42 / 0.2)" />

      <g className="m-float">
        <g className="m-arm m-arm-l">
          <path d="M36 118 Q14 126 14 150" stroke={c1} strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="14" cy="152" r="10" fill="#e0e7ff" />
        </g>
        <g className="m-arm m-arm-r">
          <path d="M164 118 Q186 126 186 150" stroke={c2} strokeWidth="13" strokeLinecap="round" fill="none" />
          <PropShape prop={prop} />
          <circle cx="186" cy="152" r="10" fill="#e0e7ff" />
        </g>

        <path className="m-body" d="M100 18 L172 44 V112 C172 160 140 196 100 214 C60 196 28 160 28 112 V44 Z" fill={`url(#b${id})`} />
        <path d="M100 30 L160 52 V78 C128 68 76 68 40 82 V52 Z" fill="#fff" opacity="0.16" />
        <path d="M100 18 L172 44 V112 C172 160 140 196 100 214 C60 196 28 160 28 112 V44 Z" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />

        {/* eyebrows (alert / sad) */}
        {mood === 'alert' ? <path d="M60 80 L88 88 M140 80 L112 88" stroke="#1e1b4b" strokeWidth="5" strokeLinecap="round" /> : null}
        {mood === 'sad' ? <path d="M62 86 L88 80 M138 86 L112 80" stroke="#1e1b4b" strokeWidth="5" strokeLinecap="round" /> : null}

        <g className="m-eye">
          <ellipse cx="76" cy="106" rx="15" ry="17" fill="#fff" />
          <g className="m-pupil"><circle cx="78" cy="108" r="7.5" fill="#1e1b4b" /><circle cx="81" cy="104" r="2.6" fill="#fff" /></g>
        </g>
        <g className="m-eye">
          <ellipse cx="124" cy="106" rx="15" ry="17" fill="#fff" />
          <g className="m-pupil"><circle cx="126" cy="108" r="7.5" fill="#1e1b4b" /><circle cx="129" cy="104" r="2.6" fill="#fff" /></g>
        </g>
        <ellipse cx="60" cy="134" rx="9" ry="5" fill="#f9a8d4" opacity="0.65" />
        <ellipse cx="140" cy="134" rx="9" ry="5" fill="#f9a8d4" opacity="0.65" />
        <path
          className="m-mouth"
          d={mouth.d}
          stroke="#1e1b4b"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={mouth.fill ? '#1e1b4b' : 'none'}
        />
        <path d="M86 176 l10 10 l18 -20" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
      </g>

      {mood === 'alert' ? (
        <g className="m-bubble">
          <circle cx="176" cy="6" r="20" fill="#fff" stroke="#dc2626" strokeWidth="4" />
          <text x="176" y="16" fontSize="28" fontWeight="900" fill="#dc2626" textAnchor="middle">!</text>
        </g>
      ) : null}
      {mood === 'thinking' ? (
        <g className="m-dots" fill="#a5b4fc">
          <circle cx="160" cy="10" r="6" /><circle cx="178" cy="-4" r="8" /><circle cx="200" cy="-18" r="10" />
        </g>
      ) : null}
      {mood === 'cheer' ? (
        <g className="m-sparkle">
          <path d="M20 0 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="#facc15" />
          <path d="M180 -10 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" fill="#f472b6" />
          <path d="M200 60 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" fill="#38bdf8" />
        </g>
      ) : null}
    </svg>
  )
}
