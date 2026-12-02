import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { LetterTitle } from "@/components/services/design/letter-title";
import { BeforeAfter } from "@/components/services/design/before-after";
import { Band, MethodBand, NumberedList, SectionHead, ServiceProjects, StackTable } from "@/components/services/premium/kit";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_DESIGN } from "@/lib/page-texts/service-design";
import { ServiceFAQ } from "@/components/services/service-faq";
import { ServiceSchema } from "@/components/seo/service-schema";

export const metadata: Metadata = {
  title: "Design UI/UX à Rouen - Des interfaces qui font agir vos visiteurs",
  description:
    "Vos visiteurs comprennent et passent à l'action. Design UI/UX par une agence web à Rouen : maquettes Figma, design system, prototypage, accessibilité. Normandie et toute la France.",
  alternates: { canonical: "https://krealabs.fr/services/design-uiux" },
};

/**
 * Design UI/UX. Rhythm: hero (letters snapping into place), the
 * wireframe / final comparison on Prairie, projects, what you get, the
 * method on Bocage, tools, FAQ on Prairie, closing Bocage band.
 */
export default async function DesignUiUxPage() {
  const t = await getPageTexts(SERVICE_DESIGN);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Design UI/UX et design system"
        description="Design d'interfaces web et mobile à Rouen. Wireframes, maquettes Figma, design system, prototypage. Interfaces accessibles WCAG, mémorables, pensées pour convertir."
        url="https://krealabs.fr/services/design-uiux"
        serviceType="Design UI/UX"
        priceRange="€€"
        offers={[
          { name: "Audit UX" },
          { name: "Maquettes haute fidélité Figma" },
          { name: "Design system" },
          { name: "Prototypage interactif" },
          { name: "Accessibilité WCAG" },
        ]}
      />
      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={t.heroTitle.replace(/\*/g, "")}
        titleSlot={
          <LetterTitle
            className="kp-h1 kps-hero-title mt-8"
            lines={t.heroTitle.split("\n").map((line) => ({ text: line.replace(/\*/g, "") }))}
          />
        }
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "/services" }}
        shape="sphere"
      />

      {/* SIGNATURE: wireframe vs final design, dragged or scrolled */}
      <Band tone="prairie" labelledBy="avant-apres-title">
        <SectionHead n="02" label={t.beforeEyebrow} id="avant-apres-title" title={rich(t.beforeTitle)} text={t.beforeText} />
        <div data-scroll data-reveal="up">
          <BeforeAfter />
        </div>
      </Band>

      <ServiceProjects n="03" slugs={["pas-de-serie", "mbe-bihorel"]} label={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      {/* WHAT YOU GET */}
      <Band labelledBy="prestations-title" className="!pt-0">
        <SectionHead n="04" label={t.featuresEyebrow} id="prestations-title" title={rich(t.featuresTitle)} text={t.featuresText} />
        <NumberedList items={t.features} />
      </Band>

      <MethodBand n="05" label={t.methodEyebrow} title={rich(t.methodTitle)} text={<p>{t.methodText}</p>} steps={t.steps} />

      {/* TOOLS */}
      <Band labelledBy="outils-title">
        <SectionHead n="06" label={t.toolsEyebrow} id="outils-title" title={rich(t.toolsTitle)} />
        <StackTable compact items={t.tools} />
      </Band>

      <ServiceFAQ number="07" tone="prairie" title={rich(t.faqTitle)} items={t.faq} />

      <PageCta t={t} />
    </main>
  );
}
