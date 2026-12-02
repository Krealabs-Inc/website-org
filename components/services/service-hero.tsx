import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { BrandPiece, type PieceKind } from "@/components/ui/brand-piece";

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
  /** Titre avec balises <em> pour les mots en serif italique */
  title: React.ReactNode;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** One flat brand piece on the right, per service. */
  shape?: HeroShape;
}

export function ServiceHero({
  eyebrow,
  number,
  title,
  description,
  primaryCta = { label: "Parler de mon projet", href: "/contact" },
  secondaryCta = { label: "Voir toutes les solutions", href: "/services" },
  shape,
}: ServiceHeroProps) {
  return (
    <section className="relative pt-32 pb-[var(--kl-section)] md:pt-40">
      <Container>
        <Link
          href="/services"
          className="kp-link kp-caption mb-10"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          Retour aux services
        </Link>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow number={number} className="mb-8">
              {eyebrow}
            </Eyebrow>
            <h1 className="text-display">{title}</h1>
            <p className="text-body-lg mt-8 max-w-2xl">{description}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href={primaryCta.href}>
                  {primaryCta.label}
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            </div>
          </div>
          {shape && (
            <div className="lg:col-span-5 lg:col-start-8">
              <BrandPiece kind={PIECE[shape]} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
