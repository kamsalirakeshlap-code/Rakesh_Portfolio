/**
 * Graceful in-app fallback shown while the portrait loads or if the file
 * is missing. Clearly a placeholder — never a fake person.
 */
export function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0 bg-ink-900" data-testid="portrait-placeholder">
      <svg
        viewBox="0 0 880 1100"
        className="h-full w-full"
        role="img"
        aria-label="Placeholder for your portrait photograph — replace public/portrait.jpg with your photo"
      >
        <defs>
          <linearGradient id="pp-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#071329" />
            <stop offset="1" stopColor="#0b1c3a" />
          </linearGradient>
          <linearGradient id="pp-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0ea5ff" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect width="880" height="1100" fill="url(#pp-bg)" />
        <g stroke="#94a3b8" strokeOpacity="0.07">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 110} y1="0" x2={(i + 1) * 110} y2="1100" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 110} x2="880" y2={(i + 1) * 110} />
          ))}
        </g>
        <g fill="none" stroke="url(#pp-line)" strokeWidth="5" strokeLinecap="round" opacity="0.75">
          <circle cx="440" cy="400" r="130" />
          <path d="M 215 830 Q 215 640 440 640 Q 665 640 665 830" />
        </g>
        <text
          x="440"
          y="952"
          textAnchor="middle"
          fill="#f8fafc"
          fontFamily="'Space Grotesk Variable', 'Inter Variable', sans-serif"
          fontSize="42"
          fontWeight="700"
          letterSpacing="6"
        >
          YOUR PHOTO HERE
        </text>
        <text
          x="440"
          y="1006"
          textAnchor="middle"
          fill="#a7b4c8"
          fontFamily="'Inter Variable', sans-serif"
          fontSize="26"
        >
          Replace public/portrait.jpg
        </text>
      </svg>
    </div>
  )
}
