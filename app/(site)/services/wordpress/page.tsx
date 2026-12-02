import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { EditorDemo } from "@/components/services/wordpress/editor-demo";
import { LiveEdit } from "@/components/services/wordpress/live-edit";
import { Band, MethodBand, NumberedList, SectionHead, ServiceProjects, StackTable } from "@/components/services/premium/kit";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_WORDPRESS } from "@/lib/page-texts/service-wordpress";
import { ServiceResources } from "@/components/services/service-resources";
import { ServiceFAQ } from "@/components/services/service-faq";
import { ServiceSchema } from "@/components/seo/service-schema";

export const metadata: Metadata = {
  title: "Agence WordPress à Rouen - Création, refonte, WooCommerce, SEO",
  description:
    "Agence WordPress à Rouen : vous modifiez vos contenus vous-même, votre site reste rapide et sécurisé. Création sur mesure, refonte, WooCommerce, SEO et maintenance en Normandie, sans page builder.",
  alternates: { canonical: "https://krealabs.fr/services/wordpress" },
  openGraph: {
    title: "Agence WordPress à Rouen - Krealabs",
    description:
      "Vous gérez votre site WordPress vous-même, on s'occupe du reste : création sur mesure, WooCommerce, refonte, SEO, maintenance. Agence web à Rouen, en Normandie.",
    url: "https://krealabs.fr/services/wordpress",
    type: "website",
  },
};

export default async function WordpressPage() {
  const t = await getPageTexts(SERVICE_WORDPRESS);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Création de site WordPress sur mesure"
        description="Agence WordPress à Rouen : création, refonte, WooCommerce, SEO, maintenance, sécurité. Thèmes custom (pas de page builders), plugins développés à la main, headless WordPress quand pertinent."
        url="https://krealabs.fr/services/wordpress"
        serviceType="Création de site WordPress"
        priceRange="€€"
        offers={[
          { name: "Création WordPress sur mesure", description: "Thème custom, ACF Pro, pas de page builders" },
          { name: "Refonte & migration", description: "Migration Wix/Squarespace/Webflow vers WordPress propre" },
          { name: "WooCommerce e-commerce", description: "Boutiques en ligne complètes" },
          { name: "SEO WordPress", description: "Audit, optimisation Yoast/RankMath, Core Web Vitals" },
          { name: "Maintenance & sécurité", description: "Forfaits mensuels, monitoring, durcissement" },
          { name: "Plugins & thèmes custom", description: "Développement WP sur mesure" },
          { name: "Headless WordPress", description: "WP back + Next.js front" },
        ]}
      />
      {/* HERO: an editor that writes and publishes on its own */}
      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact?type=devis" }}
        secondaryCta={{ label: t.heroSecondary, href: "/services" }}
        visual={<EditorDemo />}
      />

      {/* SIGNATURE: you edit, your site follows (Prairie band) */}
      <LiveEdit n="02" />

      {/* WHAT YOU GET: an editorial numbered list */}
      <Band labelledBy="prestations-title">
        <SectionHead n="03" label={t.featuresEyebrow} id="prestations-title" title={rich(t.featuresTitle)} text={t.featuresText} />
        <NumberedList items={t.features} />
      </Band>

      <ServiceProjects n="04" slugs={["iliass", "main-verte"]} label={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      {/* METHOD: Bocage band */}
      <MethodBand
        n="05"
        label={t.methodEyebrow}
        title={rich(t.methodTitle)}
        text={
          <>
            <p>{rich(t.methodText1)}</p>
            <p>{rich(t.methodText2)}</p>
          </>
        }
        steps={t.steps}
      />

      {/* STACK: the extensions we install, and the one we never do */}
      <Band labelledBy="stack-title">
        <SectionHead n="06" label={t.stackEyebrow} id="stack-title" title={rich(t.stackTitle)} text={t.stackText} />
        <StackTable compact
          items={t.stack.map((tool) =>
            tool.name === "Aucun"
              ? { name: "Page builder", kind: "Jamais installé", tagline: tool.tagline }
              : { name: tool.name, kind: tool.kind, tagline: tool.tagline },
          )}
        />
      </Band>

      {/* SECTORS: Prairie band */}
      <Band tone="prairie" labelledBy="secteurs-title">
        <SectionHead n="07" label={t.sectorsEyebrow} id="secteurs-title" title={rich(t.sectorsTitle)} text={t.sectorsText} />
        <ul className="kps-cols kp-grid gap-y-12" data-scroll data-reveal="stagger">
          {t.sectors.map((s) => (
            <li key={s.title} className="col-span-12 md:col-span-6 lg:col-span-4">
              <h3 className="kp-h3">{s.title}</h3>
              <p className="kp-body mt-3">{s.description}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* FAQ WORDPRESS - avec FAQPage schema */}
      <ServiceFAQ number="08" title={rich(t.faqTitle)} items={t.faq} />

      <ServiceResources
        number="09"
        flush
        articles={[
          { href: "/blog/headless-wordpress-nextjs-guide", kicker: "Headless", title: "Headless WordPress avec Next.js : le guide honnête (et quand l'éviter)" },
          { href: "/blog/pourquoi-wordpress-reste-le-bon-choix-2026", kicker: "WordPress", title: "Pourquoi WordPress reste le bon choix en 2026" },
          { href: "/blog/refonte-wordpress-2026-methode-agence-rouen", kicker: "Refonte", title: "Refonte WordPress 2026 : la méthode complète d'une agence à Rouen" },
          { href: "/blog/delais-livraison-site-wordpress", kicker: "Planning", title: "Combien de temps pour livrer un site WordPress ?" },
          { href: "/blog/woocommerce-b2b-erp-tarifs-negocies", kicker: "WooCommerce B2B", title: "WooCommerce B2B : intégrations ERP et tarifs négociés" },
        ]}
      />

      <PageCta t={t} />
    </main>
  );
}
