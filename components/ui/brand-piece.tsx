import { cn } from "@/lib/utils";

export type PieceKind = "square" | "disc" | "quarter" | "symbol";

/**
 * One of the brand's pieces, drawn flat and large (no 3D, no image): the
 * visual of an inner-page hero, one piece per page family. `symbol` draws
 * all three, with the logo's exact geometry. Decorative.
 */
export function BrandPiece({ kind, className }: { kind: PieceKind; className?: string }) {
  return (
    <div aria-hidden className={cn("kp-brand-piece", `kp-brand-piece--${kind}`, className)}>
      {kind === "symbol" ? (
        <>
          <span className="kp-piece kp-piece--square" />
          <span className="kp-piece kp-piece--disc" />
          <span className="kp-piece kp-piece--quarter" />
        </>
      ) : (
        <span />
      )}
    </div>
  );
}
