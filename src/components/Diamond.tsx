/**
 * The logo's diamond: a solid hairline square at 45° and a dotted inner line, in the same
 * proportions as the authentic logo (inner half-diagonal = 92.5 % of the outer). Decorative.
 * Strokes do not scale with the size (hairlines stay hairlines), so the dot spacing is given in
 * screen pixels. `animated` adds the class the signature intro animates (src/styles/index.css).
 */
export function Diamond({
  className = '',
  animated = false,
  strokeWidth = 1.2,
  dotGap = 7,
}: {
  className?: string
  animated?: boolean
  strokeWidth?: number
  /** Distance between the dots of the inner line, in px. */
  dotGap?: number
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${animated ? 'hero-diamond ' : ''}${className}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      overflow="visible"
    >
      <path d="M50 0.8L99.2 50L50 99.2L0.8 50Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="miter" vectorEffect="non-scaling-stroke" />
      <path
        d="M50 4.5L95.5 50L50 95.5L4.5 50Z"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.5}
        strokeDasharray={`0 ${dotGap}`}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
