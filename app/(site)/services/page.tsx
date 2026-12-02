import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import "./premium-services.css";
import { Button } from "@/components/ui/button";
import { PageCta } from "@/components/services/page-cta";
import { SectionLabel } from "@/components/home/premium/fill";
import { Band, LinkRows } from "@/components/services/premium/kit";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICES_INDEX } from "@/lib/page-texts/services";

export const metadata: Metadata = {
  title: "Services web à Rouen : sites, apps, SEO",
  description:
    "Agence web à Rouen : un site que vous gérez vous-même, des outils qui vous font gagner du temps, une place dans Google. Développement web en Normandie, un seul interlocuteur du devis à la mise en ligne.",
  alternates: { canonical: "https://krealabs.fr/services" },
  openGraph: {
    title: "Ce qu’on peut faire pour vous - Krealabs, agence web Rouen",
    description:
      "Agence web à Rouen : un site que vous gérez vous-même, des outils qui vous font gagner du temps, une place dans Google. Développement web en Normandie, un seul interlocuteur.",
    url: "https://krealabs.fr/services",
    type: "website",
  },
};

/**
 * Services index. Rhythm: the needs as large editorial lines on Ivoire,
 * the commitments on a Prairie band, the closing Bocage band.
 */
export default async function ServicesIndexPage() {
  const t = await getPageTexts(SERVICES_INDEX);
  return (
    <main className="kp kps">
      {/* The page opens straight on the needs: title, sentence, then the list. */}
      <section className="pt-[clamp(104px,13vh,148px)] pb-[var(--kl-section)]" aria-labelledby="services-title">
        <div className="kp-wrap">
          <div className="kp-grid kp-rise mb-[clamp(56px,7vw,112px)] items-end gap-y-8">
            <div className="col-span-12 lg:col-span-8">
              <SectionLabel n="01">{t.eyebrow}</SectionLabel>
              <h1 id="services-title" className="kp-h1 kps-hero-title mt-8">
                {rich(t.title)}
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <p className="kp-body">{t.intro}</p>
              <Button size="lg" className="mt-8" asChild>
                <Link href="/contact">
                  {t.ctaPrimary}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
          <LinkRows
            heading="h2"
            items={t.services.map((s) => ({ href: s.href, name: s.eyebrow, title: s.title, description: s.description }))}
          />
        </div>
      </section>

      {/* COMMITMENTS: three short lines on a Prairie band */}
      <Band tone="prairie">
        <SectionLabel n="02" className="mb-[clamp(48px,6vw,96px)]">
          Engagements
        </SectionLabel>
        <ul className="kps-cols kp-grid gap-y-12" data-scroll data-reveal="stagger">
          {t.commitments.map((c) => (
            <li key={c.title} className="col-span-12 md:col-span-4">
              <p className="kp-label kp-muted">{c.label}</p>
              <p className="kp-h3 mt-6">{c.title}</p>
              <p className="kp-body mt-3">{c.description}</p>
            </li>
          ))}
        </ul>
      </Band>

      <PageCta t={t} />
    </main>
  );
}
