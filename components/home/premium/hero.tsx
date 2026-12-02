"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useScroll } from "motion/react";

import { Button } from "@/components/ui/button";
import { GlassLayer } from "@/components/patterns/glass";
import { rich } from "@/components/ui/rich";

export type KpHeroTexts = {
  kpHeroLabel: string;
  kpHeroTitle: string;
  kpHeroText: string;
  kpHeroCta: string;
  kpHeroSecondary: string;
  kpLogosLabel: string;
};

// `show`: display height in px, set per logo so wide and compact marks weigh the same.
const LOGOS = [
  { src: "/assets/clients/LOGO_UNILASALLE.png", alt: "UniLaSalle", w: 1339, h: 640, show: 52 },
  { src: "/assets/clients/logo-main-vert.png", alt: "Main Verte", w: 1920, h: 739, show: 50 },
  { src: "/assets/clients/logo-traversia-officiel.png", alt: "Traversia", w: 539, h: 264, show: 50 },
  { src: "/assets/clients/logo-pas-de-serie.png", alt: "Pas de Série", w: 546, h: 346, show: 48 },
  { src: "/assets/clients/logo-meli-melo-texte.png", alt: "Méli-Mélo Studio", w: 560, h: 366, show: 52 },
];

/** The three pieces, still and flat, shown until the 3D scene has its first frame. */
function PiecesStill() {
  return (
    <svg viewBox="-2.2 -2.1 4.4 4.2" className="size-full" preserveAspectRatio="xMidYMid meet">
      <rect x="-2.2" y="-1.45" width="1" height="1" fill="#173F31" transform="rotate(-28 -1.7 -0.95)" />
      <ellipse cx="1.55" cy="-1.25" rx="0.5" ry="0.36" fill="#F4C21B" transform="rotate(14 1.55 -1.25)" />
      <path d="M0 0 H1 A1 1 0 0 0 0 -1 Z" fill="#F2B8C6" transform="translate(-0.1 1.6) rotate(-20) scale(0.9)" />
    </svg>
  );
}

/**
 * Home hero: massive headline on the left, the three 3D pieces in their own
 * column on the right (they cannot reach the text), one sentence and two
 * buttons in the first screen, client logos at the bottom.
 */
export function KpHero({ t }: { t: KpHeroTexts }) {
  const ref = useRef<HTMLElement>(null);
  // Pieces lock into the logo as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <section ref={ref} className="kp-hero" aria-labelledby="kp-hero-title">
      <div className="kp-hero-main">
        <div className="kp-wrap kp-grid w-full items-center gap-y-6">
          {/* Scene first in the DOM order on phones (above the title), right column on desktop. */}
          <div className="kp-hero-scene col-span-12 lg:order-2 lg:col-span-5 lg:h-[min(62svh,640px)]" aria-hidden>
            <GlassLayer shape="knot" layout="contained" progress={scrollYProgress} observe={ref} fallback={<PiecesStill />} />
          </div>

          {/* CSS entrance (no JS wait): the headline is the LCP and must paint at once. */}
          <div className="kp-rise col-span-12 lg:order-1 lg:col-span-7">
            <p className="kp-label mb-6 lg:mb-10">{t.kpHeroLabel}</p>
            <h1 id="kp-hero-title" className="kp-h1">
              {rich(t.kpHeroTitle, "kp-accent")}
            </h1>
            <p className="kp-body mt-6 max-w-[62ch] lg:mt-10">{t.kpHeroText}</p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <Button size="lg" asChild>
                <Link href="/contact">
                  {t.kpHeroCta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/studio">{t.kpHeroSecondary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="kp-wrap w-full pb-8 pt-12 lg:pb-10">
        <div className="flex flex-col gap-5 border-t border-[var(--border-strong)] pt-6 md:flex-row md:items-center md:gap-12">
          <p className="kp-label shrink-0 kp-muted">{t.kpLogosLabel}</p>
          <ul className="kp-hero-logos">
            {LOGOS.map((l) => (
              <li key={l.alt}>
                <Image src={l.src} alt={l.alt} width={l.w} height={l.h} sizes="200px" loading="eager" style={{ height: l.show }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
