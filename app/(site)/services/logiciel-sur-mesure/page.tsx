import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { ServiceMethod } from "@/components/services/service-method";
import { ServiceFAQ } from "@/components/services/service-faq";
import { PageCta } from "@/components/services/page-cta";
import { Band, LinkRows, NumberedList, SectionHead, ServiceProjects } from "@/components/services/premium/kit";
import { ServiceSchema } from "@/components/seo/service-schema";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_SOFTWARE } from "@/lib/page-texts/service-software";

const URL = "https://krealabs.fr/services/logiciel-sur-mesure";

export const metadata: Metadata = {
  title: "Éditeur de logiciels à Rouen : logiciel sur mesure",
  description:
    "Krealabs, éditeur de logiciels à Rouen : logiciel métier sur mesure, plateforme SaaS, portail client et automatisations pour les entreprises de Normandie. Devis gratuit sous 24h.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Éditeur de logiciels sur mesure à Rouen | Krealabs",
    description: "Logiciel métier, SaaS, portail client : des logiciels construits autour de votre façon de travailler, en Normandie.",
    url: URL,
    type: "website",
  },
};

/**
 * Custom software. Rhythm: hero, our own software on Prairie, what we
 * build, the method on Bocage, projects, FAQ on Prairie, closing Bocage band.
 */
export default async function LogicielSurMesurePage() {
  const t = await getPageTexts(SERVICE_SOFTWARE);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Développement de logiciels sur mesure"
        description="Éditeur de logiciels à Rouen : conception, développement et maintenance de logiciels métier, plateformes SaaS, portails clients et automatisations pour les entreprises de Normandie."
        url={URL}
        serviceType="Développement de logiciel sur mesure"
        priceRange="€€€"
        offers={t.features.map((f) => ({ name: f.title }))}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "https://krealabs.fr" },
          { name: "Services", url: "https://krealabs.fr/services" },
          { name: "Logiciel sur mesure", url: URL },
        ]}
      />

      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "#nos-logiciels" }}
        shape="octahedron"
      />

      {/* OUR OWN SOFTWARE: why "éditeur" is earned */}
      <Band tone="prairie" id="nos-logiciels" labelledBy="nos-logiciels-title" className="scroll-mt-24">
        <SectionHead n="02" label={t.productsEyebrow} id="nos-logiciels-title" title={rich(t.productsTitle)} text={t.productsText} />
        <LinkRows
          items={t.products.map((p) => ({
            href: p.href,
            name: p.name,
            kicker: p.kicker,
            description: p.description,
            external: p.href.startsWith("http"),
          }))}
        />
      </Band>

      {/* WHAT WE BUILD */}
      <Band labelledBy="prestations-title">
        <SectionHead n="03" label={t.featuresEyebrow} id="prestations-title" title={rich(t.featuresTitle)} text={t.featuresText} />
        <NumberedList items={t.features} />
      </Band>

      <ServiceMethod number="04" title={rich(t.methodTitle)} intro={<p>{t.methodText}</p>} steps={t.steps} />

      <ServiceProjects n="05" slugs={["iliass", "ardoise"]} label={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      <ServiceFAQ number="06" tone="prairie" title={rich(t.faqTitle)} items={t.faq} />

      <PageCta t={t} />
    </main>
  );
}
