import type { Accent, CoverKind } from '../data/types'

const accentHex: Record<Accent, string> = {
  blue: '#0ea5ff',
  cyan: '#22d3ee',
  violet: '#8b5cf6',
}

/**
 * Original, code-inspired abstract cover art per project — deliberately NOT
 * fake screenshots. Replace with real project screenshots later if you like.
 */
export function ProjectCover({ kind, accent, id }: { kind: CoverKind; accent: Accent; id: string }) {
  const a = accentHex[accent]
  const gid = `cover-${id}`

  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#071329" />
          <stop offset="1" stopColor="#0b1c3a" />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="0.78" cy="0.15" r="1">
          <stop offset="0" stopColor={a} stopOpacity="0.22" />
          <stop offset="1" stopColor={a} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill={`url(#${gid}-bg)`} />
      <rect width="640" height="400" fill={`url(#${gid}-glow)`} />
      <g stroke="#94a3b8" strokeOpacity="0.06">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 64} y1="0" x2={(i + 1) * 64} y2="400" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * 66} x2="640" y2={(i + 1) * 66} />
        ))}
      </g>

      {kind === 'dashboard' && (
        <g>
          <rect x="70" y="56" width="500" height="288" rx="16" fill="#060d1f" stroke="#ffffff" strokeOpacity="0.1" />
          <circle cx="94" cy="80" r="4" fill={a} opacity="0.85" />
          <circle cx="110" cy="80" r="4" fill="#22d3ee" opacity="0.55" />
          <circle cx="126" cy="80" r="4" fill="#8b5cf6" opacity="0.55" />
          <line x1="70" y1="96" x2="570" y2="96" stroke="#ffffff" strokeOpacity="0.06" />
          <rect x="88" y="112" width="104" height="214" rx="10" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.06" />
          <rect x="100" y="128" width="80" height="8" rx="4" fill={a} opacity="0.55" />
          <rect x="100" y="150" width="64" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
          <rect x="100" y="168" width="72" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
          <rect x="100" y="186" width="56" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
          <rect x="100" y="204" width="68" height="7" rx="3.5" fill="#64748b" opacity="0.4" />
          {[208, 326, 444].map((x) => (
            <g key={x}>
              <rect x={x} y="112" width="106" height="56" rx="10" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.06" />
              <rect x={x + 12} y="124" width="40" height="6" rx="3" fill="#64748b" opacity="0.45" />
              <rect x={x + 12} y="140" width="56" height="10" rx="5" fill={a} opacity="0.65" />
            </g>
          ))}
          <rect x="208" y="184" width="344" height="142" rx="10" fill="#ffffff" fillOpacity="0.02" stroke="#ffffff" strokeOpacity="0.06" />
          <path
            d="M 224 296 L 268 272 L 312 284 L 356 240 L 400 252 L 444 214 L 488 228 L 532 196 L 532 312 L 224 312 Z"
            fill={a}
            opacity="0.09"
          />
          <polyline
            points="224,296 268,272 312,284 356,240 400,252 444,214 488,228 532,196"
            fill="none"
            stroke={a}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="444" cy="214" r="4" fill={a} />
          <circle cx="532" cy="196" r="4" fill={a} />
        </g>
      )}

      {kind === 'chart' && (
        <g>
          <line x1="100" y1="330" x2="560" y2="330" stroke="#64748b" strokeOpacity="0.5" />
          <line x1="100" y1="70" x2="100" y2="330" stroke="#64748b" strokeOpacity="0.5" />
          {[
            [140, 300], [180, 284], [215, 296], [250, 262], [285, 270], [320, 238],
            [355, 248], [395, 210], [430, 222], [470, 186], [505, 196], [540, 160],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5.5" fill={i % 3 === 0 ? '#8b5cf6' : a} opacity="0.8" />
          ))}
          {[
            [160, 240], [230, 210], [300, 190], [380, 160], [460, 130],
          ].map(([x, y], i) => (
            <circle key={`b${i}`} cx={x} cy={y} r="4.5" fill="#64748b" opacity="0.55" />
          ))}
          <path d="M 110 306 C 240 268 380 200 552 128" fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" opacity="0.9" />
          <rect x="440" y="72" width="110" height="34" rx="9" fill="#060d1f" stroke="#ffffff" strokeOpacity="0.1" />
          <circle cx="458" cy="89" r="4" fill={a} />
          <rect x="470" y="85" width="66" height="7" rx="3.5" fill="#64748b" opacity="0.5" />
        </g>
      )}

      {kind === 'pulse' && (
        <g>
          <circle cx="320" cy="205" r="130" fill="none" stroke={a} strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="320" cy="205" r="90" fill="none" stroke={a} strokeOpacity="0.1" strokeWidth="1.5" />
          <polyline
            points="60,210 180,210 210,210 232,148 254,262 276,188 296,210 360,210 392,210 414,158 436,252 456,198 476,210 580,210"
            fill="none"
            stroke={a}
            strokeWidth="10"
            strokeOpacity="0.14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="60,210 180,210 210,210 232,148 254,262 276,188 296,210 360,210 392,210 414,158 436,252 456,198 476,210 580,210"
            fill="none"
            stroke={a}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="232" cy="148" r="5" fill={a} />
          <circle cx="414" cy="158" r="5" fill={a} />
          <g stroke="#64748b" strokeOpacity="0.5" strokeWidth="2">
            <path d="M 120 96 v 16 M 112 104 h 16" />
            <path d="M 520 300 v 16 M 512 308 h 16" />
          </g>
        </g>
      )}

      {kind === 'vision' && (
        <g>
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => {
              const x = 160 + col * 112
              const y = 48 + row * 112
              const highlight = row === 1 && col === 1
              return (
                <g key={`${row}-${col}`}>
                  <rect
                    x={x}
                    y={y}
                    width="96"
                    height="96"
                    rx="12"
                    fill={highlight ? a : '#ffffff'}
                    fillOpacity={highlight ? 0.14 : 0.03}
                    stroke={highlight ? a : '#ffffff'}
                    strokeOpacity={highlight ? 0.9 : 0.09}
                    strokeWidth={highlight ? 2 : 1}
                  />
                  {highlight ? (
                    <circle cx={x + 48} cy={y + 48} r="22" fill="none" stroke={a} strokeWidth="2.5" />
                  ) : (
                    <rect x={x + 28} y={y + 28} width="40" height="40" rx="8" fill="none" stroke="#64748b" strokeOpacity="0.45" strokeWidth="2" />
                  )}
                </g>
              )
            }),
          )}
          <rect x="384" y="150" width="56" height="18" rx="9" fill={a} opacity="0.9" />
        </g>
      )}

      {kind === 'detection' && (
        <g>
          <rect x="120" y="110" width="180" height="150" rx="6" fill={a} fillOpacity="0.07" stroke={a} strokeWidth="2.5" />
          <rect x="120" y="86" width="72" height="17" rx="8.5" fill={a} opacity="0.9" />
          <rect x="360" y="150" width="150" height="130" rx="6" fill="#8b5cf6" fillOpacity="0.07" stroke="#8b5cf6" strokeWidth="2.5" />
          <rect x="360" y="126" width="60" height="17" rx="8.5" fill="#8b5cf6" opacity="0.9" />
          <g stroke={a} strokeWidth="4" strokeLinecap="round">
            <path d="M 108 122 v -14 h 14 M 312 122 v -14 h -14 M 108 248 v 14 h 14 M 312 248 v 14 h -14" fill="none" />
          </g>
          <circle cx="210" cy="185" r="4" fill={a} />
          <circle cx="435" cy="215" r="4" fill="#8b5cf6" />
          <line x1="60" y1="330" x2="580" y2="330" stroke="#64748b" strokeOpacity="0.35" strokeDasharray="6 8" />
        </g>
      )}

      {kind === 'chat' && (
        <g>
          <rect x="120" y="88" width="250" height="76" rx="18" fill="#ffffff" fillOpacity="0.05" stroke="#ffffff" strokeOpacity="0.12" />
          <rect x="142" y="110" width="150" height="9" rx="4.5" fill="#64748b" opacity="0.55" />
          <rect x="142" y="130" width="110" height="9" rx="4.5" fill="#64748b" opacity="0.35" />
          <rect x="270" y="194" width="250" height="76" rx="18" fill={a} fillOpacity="0.14" stroke={a} strokeOpacity="0.8" />
          <rect x="292" y="216" width="170" height="9" rx="4.5" fill={a} opacity="0.75" />
          <rect x="292" y="236" width="120" height="9" rx="4.5" fill={a} opacity="0.45" />
          <rect x="120" y="300" width="130" height="46" rx="16" fill="#ffffff" fillOpacity="0.05" stroke="#ffffff" strokeOpacity="0.12" />
          <circle cx="152" cy="323" r="5" fill={a} opacity="0.9" />
          <circle cx="172" cy="323" r="5" fill={a} opacity="0.55" />
          <circle cx="192" cy="323" r="5" fill={a} opacity="0.3" />
        </g>
      )}
    </svg>
  )
}
