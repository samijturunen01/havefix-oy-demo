import { asset } from '../core/runtime'

/**
 * The authentic Havefix logo (traced to vector, public/brand/*). The header uses the stacked
 * wordmark without the diamond (responsive variant – docs/ASSET_PROVENANCE.md); the footer and
 * the 404 page use the full lockup. Both are <img>: cached once, crisp at every size.
 * The link around them provides the accessible name, so the images are decorative (alt="").
 */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <img src={asset('brand/havefix-wordmark.svg')} alt="" width={730} height={334} className="block h-full w-auto" />
      {/* Intro: the gloss of the signature animation also passes over the wordmark. */}
      <span
        aria-hidden="true"
        className="wordmark-gloss pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/70 to-transparent mix-blend-overlay"
      />
    </span>
  )
}

export function LogoLockup({ className = '' }: { className?: string }) {
  return <img src={asset('brand/havefix-logo.svg')} alt="" width={740} height={572} className={className} />
}
