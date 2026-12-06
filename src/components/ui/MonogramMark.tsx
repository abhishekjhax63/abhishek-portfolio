import { cn } from '../../lib/utils'

/**
 * Custom AJ monogram — original metallic typography built from vector paths.
 * Used as the brand mark, favicon motif and image fallback.
 */
export function MonogramMark({
  className,
  gold = false,
}: {
  className?: string
  gold?: boolean
}) {
  const id = gold ? 'aj-gold' : 'aj-steel'
  return (
    <svg viewBox="0 0 100 100" className={cn('h-8 w-8', className)} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {gold ? (
            <>
              <stop offset="0%" stopColor="#f6ead0" />
              <stop offset="45%" stopColor="#d8c199" />
              <stop offset="100%" stopColor="#9a7f4f" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="42%" stopColor="#c7cdd4" />
              <stop offset="60%" stopColor="#8b939c" />
              <stop offset="100%" stopColor="#dfe4ea" />
            </>
          )}
        </linearGradient>
      </defs>
      {/* A */}
      <path
        d="M8 82 L30 18 L40 18 L62 82 L50 82 L44 62 L26 62 L20 82 Z M30 50 L40 50 L35 33 Z"
        fill={`url(#${id})`}
      />
      {/* J */}
      <path
        d="M66 18 L92 18 L92 60 C92 74 84 82 72 82 C63 82 57 78 54 71 L64 65 C66 69 68 71 72 71 C77 71 80 68 80 60 L80 29 L66 29 Z"
        fill={`url(#${id})`}
      />
    </svg>
  )
}
