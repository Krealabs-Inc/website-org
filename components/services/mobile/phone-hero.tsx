import type { ReactNode } from "react";

import { BrandPiece } from "@/components/ui/brand-piece";

/**
 * Mobile apps hero: a centred headline, then the brand's square drawn flat
 * under it (the former 3D phone). No 3D, no script.
 */
export function PhoneHero({ children }: { children: ReactNode }) {
  return (
    <section className="relative pt-32 pb-[var(--kl-section)] md:pt-40">
      <div className="relative">{children}</div>
      <BrandPiece kind="square" className="mt-16 !w-[min(46%,260px)] lg:mx-auto" />
    </section>
  );
}
