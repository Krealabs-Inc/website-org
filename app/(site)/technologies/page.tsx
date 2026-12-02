import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Technologies - Stack technique Krealabs",
  description:
    "Les technologies que nous utilisons chez Krealabs : Next.js, React, React Native, TypeScript. Stack moderne pour des projets web et mobile maintenables et performants.",
  alternates: { canonical: "https://krealabs.fr/technologies" },
  openGraph: {
    title: "Technologies - Stack technique Krealabs",
    description:
      "Les technologies que nous utilisons chez Krealabs : Next.js, React, React Native, TypeScript. Stack moderne pour des projets web et mobile maintenables et performants.",
    url: "https://krealabs.fr/technologies",
    type: "website",
  },
};

import "../services/premium-services.css";
import { Button } from "@/components/ui/button";
import { PageCta } from "@/components/services/page-cta";
import { SectionLabel } from "@/components/home/premium/fill";
import { Band, LinkRows } from "@/components/services/premium/kit";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { TECHNOLOGIES } from "@/lib/page-texts/technologies";
import { TechMap } from "@/components/tech/tech-map";

/**
 * Technologies index. Rhythm: hero, the tools as large editorial lines,
 * the map of how they connect on a Prairie band (large screens), the
 * closing Bocage band.
 */
export default async function TechnologiesPage() {
  const t = await getPageTexts(TECHNOLOGIES);
  return (
    <main className="kp kps">
      <section className="pt-[clamp(104px,13vh,148px)] pb-[var(--kl-section)]" aria-labelledby="tech-title">
        <div className="kp-wrap">
          <div className="kp-grid kp-rise mb-[clamp(56px,7vw,112px)] items-end gap-y-8">
            <div className="col-span-12 lg:col-span-8">
              <SectionLabel n="01">{t.eyebrow}</SectionLabel>
              <h1 id="tech-title" className="kp-h1 kps-hero-title mt-8">
                {rich(t.title)}
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <p className="kp-body">{t.intro}</p>
              <Button size="lg" className="mt-8" asChild>
                <Link href="/contact">
                  {t.cta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          {/* The tools, one large line each */}
          <LinkRows heading="h2" items={t.tools.map((tool) => ({ href: tool.href, name: tool.name, kicker: tool.kind, description: tool.description }))} />
        </div>
      </section>

      {/* SIGNATURE: how the tools connect (large screens) */}
      <Band tone="prairie" className="hidden md:block">
        <p className="kp-body mb-10">{t.mapHint}</p>
        <TechMap />
      </Band>

      <PageCta t={t} />
    </main>
  );
}
