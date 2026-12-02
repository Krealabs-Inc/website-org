import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { Gauges } from "@/components/services/seo/gauges";
import { SerpClimb } from "@/components/services/seo/serp-climb";
import { LoadRace } from "@/components/services/seo/load-race";
import { Band, MethodBand, NumberedList, SectionHead, StackTable } from "@/components/services/premium/kit";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_SEO } from "@/lib/page-texts/service-seo";
import { ServiceResources } from "@/components/services/service-resources";
import { ServiceFAQ } from "@/components/services/service-faq";
import { ServiceSchema } from "@/components/seo/service-schema";

export const metadata: Metadata = {
  title: "SEO local Rouen : vos clients vous trouvent sur Google",
  description:
    "Vous apparaissez quand vos clients cherchent votre métier à Rouen. Audit SEO, référencement local et Core Web Vitals par une agence web à Rouen, en Normandie. Résultats mesurés avant/après.",
  alternates: { canonical: "https://krealabs.fr/services/performance-seo" },
};

/**
 * Performance & SEO. Rhythm: hero with the target scores, the results page
 * climb on Prairie, the loading race, the levers, the method on Bocage,
 * tools, FAQ on Prairie, resources, closing Bocage band.
 */
export default async function PerformanceSeoPage() {
  const t = await getPageTexts(SERVICE_SEO);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Audit SEO et optimisation performance"
        description="Audit SEO technique, optimisation Core Web Vitals, référencement local Rouen et Normandie. Schema.org, sitemap, contenus, Lighthouse 95+."
        url="https://krealabs.fr/services/performance-seo"
        serviceType="Audit SEO et optimisation performance web"
        priceRange="€€"
        offers={[
          { name: "Audit Core Web Vitals" },
          { name: "SEO technique" },
          { name: "SEO local Rouen" },
          { name: "Optimisation contenus" },
          { name: "Suivi mensuel" },
        ]}
      />
      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "/services" }}
        visual={<Gauges />}
      />

      {/* SIGNATURE: your site climbing a results page */}
      <SerpClimb n="02" />

      {/* SPEED: two pages racing */}
      <Band labelledBy="vitesse-title">
        <SectionHead n="03" label={t.speedEyebrow} id="vitesse-title" title={rich(t.speedTitle)} text={t.speedText} />
        <LoadRace />
      </Band>

      {/* WHAT YOU GET: the levers, each with how it is measured */}
      <Band labelledBy="leviers-title" className="!pt-0">
        <SectionHead n="04" label={t.featuresEyebrow} id="leviers-title" title={rich(t.featuresTitle)} text={t.featuresText} />
        <NumberedList items={t.features.map((f) => ({ title: f.title, description: f.description, meta: f.metric }))} metaLabel="Mesuré par" />
      </Band>

      <MethodBand n="05" label={t.methodEyebrow} title={rich(t.methodTitle)} text={<p>{t.methodText}</p>} steps={t.steps} />

      {/* TOOLS */}
      <Band labelledBy="outils-title">
        <SectionHead n="06" label={t.toolsEyebrow} id="outils-title" title={rich(t.toolsTitle)} />
        <StackTable compact items={t.tools} />
      </Band>

      <ServiceFAQ number="07" tone="prairie" title={rich(t.faqTitle)} items={t.faq} />

      <ServiceResources
        number="08"
        articles={[
          { href: "/blog/seo-local-rouen-guide-pme", kicker: "SEO local", title: "Guide SEO local pour les PME de Rouen et Normandie" },
          { href: "/blog/core-web-vitals-2026-inp", kicker: "Core Web Vitals", title: "Core Web Vitals 2026 : INP a remplacé FID, ce que ça change" },
          { href: "/blog/lighthouse-100-guide-pme", kicker: "Performance", title: "Lighthouse 100/100 : le guide pratique pour PME" },
          { href: "/blog/schema-org-agences-web", kicker: "Données structurées", title: "Schema.org pour agences web : guide balisage complet" },
          { href: "/blog/ai-search-agences-adaptation-2026", kicker: "AI search", title: "AI search : comment les agences web doivent s'adapter en 2026" },
        ]}
      />

      <PageCta t={t} />
    </main>
  );
}
