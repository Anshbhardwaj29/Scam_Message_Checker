/** Animated scammer villain. variant "cop" wears a fake police cap; busted shows a FAKE stamp. Decorative only. */
export function Scammer({ variant = 'hood', busted = false, size = 180, className = '' }: { variant?: 'hood' | 'cop'; busted?: boolean; size?: number; className?: string }) {
  return (
    <svg
      className={`scammer ${busted ? 'busted' : ''} ${className}`}
      width={size}
      height={size * 1.2}
      viewBox="0 0 200 240"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="100" cy="232" rx="56" ry="7" fill="rgb(0 0 0 / 0.25)" />
      <g className="s-sway">
        {/* torso */}
        <path d="M36 232 C36 172 60 146 100 146 C140 146 164 172 164 232 Z" fill={variant === 'cop' ? '#1e3a8a' : '#1f2937'} />
        {variant === 'cop' ? (
          <>
            <path d="M100 150 L100 232" stroke="#172554" strokeWidth="3" />
            <rect x="112" y="170" width="26" height="16" rx="3" fill="#facc15" />
            <text x="125" y="182" fontSize="9" fontWeight="900" fill="#1e3a8a" textAnchor="middle">CBI?</text>
          </>
        ) : (
          <path d="M80 150 Q100 176 120 150" stroke="#111827" strokeWidth="4" fill="none" />
        )}

        {/* head / hood */}
        {variant === 'cop' ? (
          <>
            <ellipse cx="100" cy="100" rx="44" ry="50" fill="#d6a77a" />
            <path d="M52 66 Q100 22 148 66 L140 78 H60 Z" fill="#1e3a8a" />
            <rect x="52" y="74" width="96" height="10" rx="3" fill="#0f172a" />
            <circle cx="100" cy="54" r="8" fill="#facc15" />
            {/* sunglasses */}
            <rect x="66" y="92" width="28" height="16" rx="6" fill="#0f172a" />
            <rect x="106" y="92" width="28" height="16" rx="6" fill="#0f172a" />
            <path d="M94 98 H106" stroke="#0f172a" strokeWidth="4" />
            <path className="s-glint" d="M72 96 l8 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <path d="M80 128 Q100 120 120 128" stroke="#3f2a1a" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M86 138 Q100 146 114 136" stroke="#7c2d12" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <path d="M100 28 C54 28 44 80 50 120 C55 152 80 162 100 162 C120 162 145 152 150 120 C156 80 146 28 100 28 Z" fill="#374151" />
            <ellipse cx="100" cy="104" rx="34" ry="40" fill="#0b1020" />
            <g className="s-eyes">
              <ellipse cx="86" cy="98" rx="8" ry="4.5" fill="#facc15" />
              <ellipse cx="114" cy="98" rx="8" ry="4.5" fill="#facc15" />
            </g>
            <path d="M84 122 Q100 134 116 122" stroke="#facc15" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* arm + ringing phone */}
        <path d="M150 182 Q172 170 168 140" stroke={variant === 'cop' ? '#1e3a8a' : '#1f2937'} strokeWidth="16" strokeLinecap="round" fill="none" />
        <g className="s-phone">
          <rect x="154" y="102" width="28" height="46" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <rect x="158" y="108" width="20" height="30" rx="2" fill="#ef4444" />
          <text x="168" y="129" fontSize="18" fontWeight="900" fill="#fff" textAnchor="middle">!</text>
          <path className="s-ring" d="M188 106 q8 8 0 18 M194 100 q14 14 0 30" stroke="#f87171" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      </g>

      {busted ? (
        <g className="s-stamp">
          <rect x="30" y="92" width="140" height="48" rx="8" fill="rgb(220 38 38 / 0.12)" stroke="#dc2626" strokeWidth="5" />
          <text x="100" y="128" fontSize="32" fontWeight="900" fill="#dc2626" textAnchor="middle" letterSpacing="4">FAKE</text>
        </g>
      ) : null}
    </svg>
  )
}
