import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BrandPiece, type PieceKind } from "@/components/ui/brand-piece";
import { SectionLabel } from "@/components/home/premium/fill";
import { cn } from "@/lib/utils";

/** Former 3D shapes, mapped to the flat brand pieces. */
type HeroShape = "knot" | "torus" | "icosahedron" | "phone" | "sphere" | "octahedron";
const PIECE: Record<HeroShape, PieceKind> = {
  knot: "symbol",
  torus: "disc",
  sphere: "disc",
  octahedron: "quarter",
  icosahedron: "square",
  phone: "square",
};

interface ServiceHeroProps {
  eyebrow: string;
  number: string;
  title: ReactNode;
  description: string;
  primaryCta?: { label: string; href: string };
  /** null: a single button. */
  secondaryCta?: { label: string; href: string } | null;
  /** One flat brand piece on the right, per service. */
  shape?: HeroShape;
  /** A demo on the right, instead of the brand piece. */
  visual?: ReactNode;
  /** The back link above the title. */
  back?: { label: string; href: string };
  /** Replaces the default h1 (e.g. an animated title). */
  titleSlot?: ReactNode;
}

/**
 * Inner-page hero in the home page's language: numbered label, large
 * Bocage title, one sentence, two rectangular buttons, and on the right a
 * flat brand piece or a demo of the service. Fits the first screen.
 */
export function ServiceHero({
  eyebrow,
  number,
  title,
  description,
  primaryCta = { label: "Parler de mon projet", href: "/contact" },
  secondaryCta = { label: "Voir toutes les solutions", href: "/services" },
  shape,
  visual,
  back = { label: "Retour aux services", href: "/services" },
  titleSlot,
}: ServiceHeroProps) {
  const side = visual ?? (shape ? <BrandPiece kind={PIECE[shape]} /> : null);
  return (
    <section className="relative pt-[clamp(104px,13vh,148px)] pb-[clamp(80px,9vw,160px)]">
      <div className="kp-wrap">
        <Link href={back.href} className="kp-link kp-caption mb-[clamp(24px,4vh,48px)]">
          <ArrowLeft className="size-3.5" aria-hidden />
          {back.label}
        </Link>

        <div className="kp-grid items-center gap-y-14">
          <div className={cn("kp-rise col-span-12", side && (visual ? "lg:col-span-6" : "lg:col-span-7"))}>
            <SectionLabel n={number}>{eyebrow}</SectionLabel>
            {titleSlot ?? <h1 className="kp-h1 kps-hero-title mt-8">{title}</h1>}
            <p className="kp-body mt-8 max-w-[52ch]">{description}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              {secondaryCta ? (
                <Button size="lg" variant="outline" asChild>
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              ) : null}
            </div>
          </div>
          {side ? (
            <div className={cn("col-span-12", visual ? "lg:col-span-6" : "lg:col-span-5 lg:col-start-8")}>{side}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
