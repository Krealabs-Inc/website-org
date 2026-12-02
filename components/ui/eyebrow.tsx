import * as React from "react"

import { cn } from "@/lib/utils"

interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Numéro ou compteur affiché avant le label (ex: "01") */
  number?: string
  /** Couleur du dot - pas affiché si false */
  dot?: boolean
}

/**
 * Eyebrow - étiquette sobre et lisible au-dessus d’un h2/h3.
 * Pattern signature : "01 / SERVICES" ou "● AGENCE ROUEN".
 */
export const Eyebrow = React.forwardRef<HTMLSpanElement, EyebrowProps>(
  ({ className, children, number, dot: _dot, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn("text-eyebrow inline-flex items-baseline gap-3", className)}
        {...props}
      >
        {/* `dot` is kept for compatibility: no more dots (premium charter). */}
        {number && (
          <>
            <span className="tabular-nums">{number}</span>
            <span aria-hidden>—</span>
          </>
        )}
        <span>{children}</span>
      </span>
    )
  },
)
Eyebrow.displayName = "Eyebrow"
