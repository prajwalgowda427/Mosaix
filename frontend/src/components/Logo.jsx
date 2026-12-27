/**
 * Rising Bars mark — pine tile, three bottom-aligned bars (emerald / honey / coral).
 * Geometry matches brand/logo-mark-light.svg so the SVG and React mark never drift.
 */
export function LogoMark({ className = 'size-9', title }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="128" height="128" rx="34" fill="#10201B" />
      <rect x="21.5" y="66.6" width="21" height="34.7" rx="8" fill="#10B981" />
      <rect x="53.5" y="40" width="21" height="61.3" rx="8" fill="#F59E0B" />
      <rect x="85.5" y="53.3" width="21" height="48" rx="8" fill="#F43F5E" />
    </svg>
  )
}

export default function Logo({ className = '', markClass = 'size-9', size = 'md' }) {
  const word =
    size === 'sm'
      ? 'text-[19px] tracking-[-0.8px]'
      : 'text-[22px] sm:text-2xl tracking-[-1px]'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClass} />
      <span className={`font-display font-extrabold leading-none text-pine ${word}`}>Mosaix</span>
    </span>
  )
}
