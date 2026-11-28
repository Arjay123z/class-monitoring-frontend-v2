type BrandLogoProps = {
  className?: string
}

function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <svg
      className={`brand-logo ${className}`.trim()}
      viewBox="0 0 48 48"
      role="img"
      aria-label="CBIT Lab Monitor logo"
    >
      <circle cx="24" cy="24" r="22" fill="#c49a3a" />
      <circle cx="24" cy="24" r="18" fill="none" stroke="#f1d27a" strokeWidth="1.5" />
      <rect x="13" y="16" width="22" height="14" rx="2" fill="#13213a" />
      <text
        x="24"
        y="25.5"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.5"
        fill="#f1d27a"
      >
        CBIT
      </text>
      <path d="M20 33h8" stroke="#13213a" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 30v3" stroke="#13213a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default BrandLogo
