import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { SheetToDashboard } from "@/components/services/dev/sheet-to-dashboard";
import { ServiceMethod } from "@/components/services/service-method";
import { Band, NumberedList, SectionHead, ServiceProjects, StackTable } from "@/components/services/premium/kit";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_DEV } from "@/lib/page-texts/service-dev";
import { ServiceResources } from "@/components/services/service-resources";
import { ServiceFAQ } from "@/components/services/service-faq";
import { ServiceSchema } from "@/components/seo/service-schema";

export const metadata: Metadata = {
  title: "Développement web Rouen, Normandie - Sites & outils sur mesure",
  description:
    "Développement web en Normandie : un site qui vous amène des clients, des outils métier sans tableurs ni ressaisie. Agence web à Rouen : sites vitrines, SaaS et applications sur mesure.",
  alternates: { canonical: "https://krealabs.fr/services/developpement-web" },
};

/**
 * Web development. Rhythm: hero, the spreadsheet-to-tool demo on Prairie,
 * what you get, the method on Bocage, the stack, projects, FAQ on Prairie,
 * resources, the closing Bocage band.
 */
export default async function DeveloppementWebPage() {
  const t = await getPageTexts(SERVICE_DEV);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Développement web sur mesure"
        description="Création de sites web et applications sur mesure à Rouen. Next.js, React, TypeScript, Python, Node.js. Sites vitrines, SaaS, plateformes B2B, API."
        url="https://krealabs.fr/services/developpement-web"
        serviceType="Création de site internet sur mesure"
        priceRange="€€€"
        offers={[
          { name: "Site vitrine moderne" },
          { name: "Application web métier" },
          { name: "E-commerce sur mesure" },
          { name: "API & backend" },
          { name: "Refonte & migration" },
        ]}
      />
      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "/services" }}
        shape="icosahedron"
      />

      {/* SIGNATURE: from the spreadsheet to the tool */}
      <SheetToDashboard n="02" />

      {/* WHAT YOU GET */}
      <Band labelledBy="prestations-title">
        <SectionHead n="03" label={t.featuresEyebrow} id="prestations-title" title={rich(t.featuresTitle)} text={t.featuresText} />
        <NumberedList items={t.features} />
      </Band>

      <ServiceMethod number="04" title={rich(t.methodTitle)} intro={<p>{t.methodText}</p>} steps={t.steps} />

      {/* STACK */}
      <Band labelledBy="stack-title">
        <SectionHead n="05" label={t.stackEyebrow} id="stack-title" title={rich(t.stackTitle)} />
        <StackTable compact items={t.stack} />
      </Band>

      <ServiceProjects n="06" slugs={["iliass", "meli-melo"]} label={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      <ServiceFAQ number="07" tone="prairie" title={rich(t.faqTitle)} items={t.faq} />

      <ServiceResources
        number="08"
        articles={[
          { href: "/blog/nextjs-16-app-router-2026", kicker: "Next.js", title: "Next.js 16 : ce qui change vraiment en 2026" },
          { href: "/blog/react-19-production-bilan-1-an", kicker: "React", title: "React 19 en production : bilan honnête après 1 an d'usage" },
          { href: "/blog/typescript-10-patterns-agence", kicker: "TypeScript", title: "TypeScript : 10 patterns qui sauvent le code en agence" },
          { href: "/blog/prisma-6-postgres-orm", kicker: "Base de données", title: "Prisma 6 : pourquoi c'est notre ORM de référence" },
        ]}
      />

      <PageCta t={t} />
    </main>
  );
}
