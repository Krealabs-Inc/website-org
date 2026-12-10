import { OrganizationSchema } from "@/components/seo/organization-schema";
import { KpHero } from "@/components/home/premium/hero";
import { KpCases, type KpCase } from "@/components/home/premium/cases";
import { KpProducts } from "@/components/home/premium/products";
import { KpServices } from "@/components/home/premium/services";
import { KpMethod } from "@/components/home/premium/method";
import { KpQuotes } from "@/components/home/premium/quotes";
import { isTodo } from "@/components/home/premium/fill";
import { KpTeam } from "@/components/home/premium/team";
import { KpFinalCta } from "@/components/home/premium/final-cta";
import { getPageTexts } from "@/lib/content/pages";
import { HOME } from "@/lib/page-texts/home";
import { getProjects } from "@/lib/content/projects";

/** Projects shown in the « Aussi en ligne » line under the three case studies. */
const OTHERS = ["pas-de-serie", "meli-melo"];

/**
 * Home page, seven sections. Rhythm: Ivoire, then full-width Bocage and
 * Prairie bands; one accented word on the whole page, in the hero title.
 * Order: hero, 01 the work, 02 services, 03 our products (KreaStudio,
 * Ardoise, commercial proposals), 04 method and commitments, 05 team,
 * testimonials (once validated), contact.
 */
export default async function HomePage() {
  const [t, projects] = await Promise.all([getPageTexts(HOME), getProjects()]);

  const cases: KpCase[] = t.kpCases.flatMap((c) => {
    // Read from Directus: a project removed there disappears from the home too.
    const p = projects.find((x) => x.slug === c.slug);
    if (!p) return [];
    return [{ slug: p.slug, name: p.name, sector: p.sector, format: p.format, domain: p.domain, url: p.url, work: p.work, result: c.result, resultLabel: c.resultLabel }];
  });
  const others = OTHERS.flatMap((slug) => {
    const p = projects.find((x) => x.slug === slug);
    return p ? [{ slug: p.slug, name: p.name, sector: p.sector }] : [];
  });

  // Testimonials only show once real quotes are in the CMS; numbering follows.
  const hasQuotes = t.kpQuotes.some((q) => q.quote && !isTodo(q.quote) && q.name && !isTodo(q.name));

  return (
    <main className="kp">
      <OrganizationSchema />
      <KpHero t={t} />
      <KpCases title={t.kpWorkTitle} more={t.kpWorkMore} cases={cases} others={others} />
      <KpServices title={t.kpServicesTitle} services={t.promises} stack={t.kpStack} />
      <KpProducts
        title={t.kpProductsTitle}
        text={t.kpProductsText}
        studio={{ label: t.kpStudioLabel, title: t.kpStudioTitle, text: t.studioText, cta: t.kpStudioCta, href: "/studio" }}
        ardoise={{ label: t.kpArdoiseLabel, title: t.kpArdoiseTitle, text: t.kpArdoiseText, cta: t.kpArdoiseCta, href: t.kpArdoiseUrl }}
        proposalsTitle={t.kpProposalsTitle}
        proposalsText={t.kpProposalsText}
        proposals={t.kpProposals}
      />
      <KpMethod title={t.kpMethodTitle} steps={t.steps} figures={t.kpFigures} />
      <KpTeam title={t.kpTeamTitle} text={t.kpTeamText} n="05" />
      <KpQuotes title={t.kpQuotesTitle} quotes={t.kpQuotes} n="06" />
      <KpFinalCta title={t.kpCtaTitle} button={t.kpCtaButton} studio={t.kpCtaStudio} n={hasQuotes ? "07" : "06"} />
    </main>
  );
}
