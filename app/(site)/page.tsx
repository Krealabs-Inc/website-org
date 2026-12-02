import { OrganizationSchema } from "@/components/seo/organization-schema";
import { KpHero } from "@/components/home/premium/hero";
import { KpCases, type KpCase } from "@/components/home/premium/cases";
import { KpFigures } from "@/components/home/premium/figures";
import { KpServices } from "@/components/home/premium/services";
import { KpStudio } from "@/components/home/premium/studio-band";
import { KpMethod } from "@/components/home/premium/method";
import { KpQuotes } from "@/components/home/premium/quotes";
import { isTodo } from "@/components/home/premium/fill";
import { HomeThreeGate } from "@/components/home/premium/three/gate";
import { KpTeam } from "@/components/home/premium/team";
import { KpFinalCta } from "@/components/home/premium/final-cta";
import { getPageTexts } from "@/lib/content/pages";
import { HOME } from "@/lib/page-texts/home";
import { PROJECTS } from "@/lib/projects";

/** Projects shown in the « Aussi en ligne » line under the three case studies. */
const OTHERS = ["pas-de-serie", "meli-melo"];

/**
 * Home page. Rhythm: Ivoire sections alternate with full-width Bocage bands
 * (Prairie for the testimonials); one accented word on the whole page, in
 * the hero title. Section order: hero, the work, figures, services,
 * KreaStudio, method, testimonials, team, final call to action.
 */
export default async function HomePage() {
  const t = await getPageTexts(HOME);

  const cases: KpCase[] = t.kpCases.flatMap((c) => {
    const p = PROJECTS.find((x) => x.slug === c.slug);
    if (!p) return [];
    return [{ slug: p.slug, name: p.name, sector: p.sector, format: p.format, domain: p.domain, url: p.url, work: p.work, result: c.result, resultLabel: c.resultLabel }];
  });
  const others = OTHERS.flatMap((slug) => {
    const p = PROJECTS.find((x) => x.slug === slug);
    return p ? [{ slug: p.slug, name: p.name }] : [];
  });

  // Testimonials only show once real quotes are in the CMS; numbering follows.
  const hasQuotes = t.kpQuotes.some((q) => q.quote && !isTodo(q.quote) && q.name && !isTodo(q.name));

  return (
    <main className="kp">
      <OrganizationSchema />
      <KpHero t={t} />
      <KpCases title={t.kpWorkTitle} more={t.kpWorkMore} cases={cases} others={others} />
      <KpFigures figures={t.kpFigures} />
      <KpServices title={t.kpServicesTitle} services={t.promises} stack={t.kpStack} />
      <KpStudio title={t.kpStudioTitle} text={t.studioText} cta={t.kpStudioCta} steps={t.studioSteps} />
      <KpMethod title={t.kpMethodTitle} steps={t.steps} />
      <KpQuotes title={t.kpQuotesTitle} quotes={t.kpQuotes} />
      <KpTeam title={t.kpTeamTitle} text={t.kpTeamText} n={hasQuotes ? "07" : "06"} />
      <KpFinalCta title={t.kpCtaTitle} button={t.kpCtaButton} studio={t.kpCtaStudio} n={hasQuotes ? "08" : "07"} />
      <HomeThreeGate />
    </main>
  );
}
