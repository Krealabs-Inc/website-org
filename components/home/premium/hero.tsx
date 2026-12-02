import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { rich } from "@/components/ui/rich";
import { NearView } from "./near-view";

export type KpHeroTexts = {
  kpHeroLabel: string;
  kpHeroTitle: string;
  kpHeroText: string;
  kpHeroCta: string;
  kpHeroSecondary: string;
  kpHeroNote: string;
  kpHeroSlot: string;
  kpLogosLabel: string;
};

// `show`: display height in px, set per logo so wide and compact marks weigh the same.
const LOGOS = [
  {
    src: "/assets/clients/LOGO_UNILASALLE.png",
    alt: "UniLaSalle",
    w: 1339,
    h: 640,
    show: 52,
  },
  {
    src: "/assets/clients/logo-main-vert.png",
    alt: "Main Verte",
    w: 1920,
    h: 739,
    show: 50,
  },
  {
    src: "/assets/clients/logo-traversia-officiel.png",
    alt: "Traversia",
    w: 539,
    h: 264,
    show: 50,
  },
  {
    src: "/assets/clients/logo-pas-de-serie.png",
    alt: "Pas de Série",
    w: 546,
    h: 346,
    show: 48,
  },
  {
    src: "/assets/clients/logo-meli-melo-texte.png",
    alt: "Méli-Mélo Studio",
    w: 560,
    h: 366,
    show: 52,
  },
];

/**
 * The Krealabs symbol, drawn large and flat with the logo's exact geometry
 * (100 × 100 grid: square 46, disc 46, quarter disc of radius 46, an 8 gap).
 * Its empty fourth case is the invitation: a link to the free mockup. On
 * hover the three pieces step aside to make room. Pure CSS, no image.
 */
function HeroPieces({ slot }: { slot: string }) {
  return (
    <div className="kp-pieces">
      <span aria-hidden className="kp-piece kp-piece--square" />
      <span aria-hidden className="kp-piece kp-piece--disc" />
      <span aria-hidden className="kp-piece kp-piece--quarter" />
      <Link href="/studio" className="kp-piece kp-piece--slot">
        <span>{slot}</span>
        <ArrowUpRight aria-hidden className="size-5" />
      </Link>
    </div>
  );
}

/**
 * Home hero (from the brand canvas, « Site web › Accueil »): the headline,
 * one sentence, two buttons and a reassurance line on the left; the symbol
 * on the right. Client logos at the bottom.
 */
export function KpHero({ t }: { t: KpHeroTexts }) {
  return (
    <section className="kp-hero" aria-labelledby="kp-hero-title">
      <div className="kp-hero-main">
        <div className="kp-wrap kp-grid w-full items-center gap-y-12">
          {/* CSS entrance (no JS wait): the headline is the LCP and must paint at once. */}
          <div className="kp-rise col-span-12 lg:col-span-7">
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
            <p className="kp-caption kp-muted mt-5">{t.kpHeroNote}</p>
          </div>

          {/* Below the buttons on phones, right columns on desktop. */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <HeroPieces slot={t.kpHeroSlot} />
          </div>
        </div>
      </div>

      <div className="kp-wrap w-full pb-8 pt-12 lg:pb-10">
        <div className="flex flex-col gap-5 border-t border-[var(--border-strong)] pt-6 md:flex-row md:items-center md:gap-12">
          <p className="kp-label shrink-0 kp-muted">{t.kpLogosLabel}</p>
          <ul className="kp-hero-logos">
            {LOGOS.map((l) => (
              <li key={l.alt}>
                {/* Height and width reserved: the logo arrives near the screen without shifting anything. */}
                <NearView
                  style={{
                    height: l.show,
                    width: Math.round((l.show * l.w) / l.h),
                  }}
                >
                  <Image
                    src={l.src}
                    alt={l.alt}
                    width={l.w}
                    height={l.h}
                    sizes="160px"
                    style={{ height: l.show }}
                  />
                </NearView>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
