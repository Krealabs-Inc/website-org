import { Metadata } from "next";

import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { CALCULATOR } from "@/lib/page-texts/calculator";
import { PageCta } from "@/components/services/page-cta";
import { QuoteCalculator } from "@/components/calculator/quote-calculator";
import { EM_PLAIN, InnerHero, SectionLabel } from "../legal/_components/inner";

export const metadata: Metadata = {
  title: "Calculateur de devis - Estimer le prix de votre projet web",
  description:
    "Estimez gratuitement le prix de votre site web, e-commerce, SaaS ou application mobile en 60 secondes. Une fourchette réaliste, basée sur les tarifs d'une agence web à Rouen et le marché normand 2026.",
  alternates: { canonical: "https://krealabs.fr/calculateur" },
  openGraph: {
    title: "Calculateur de devis web - Krealabs",
    description:
      "Estimez en 4 étapes le prix de votre projet web (vitrine, e-commerce, SaaS, app mobile). Fourchette indicative basée sur le marché normand 2026.",
    url: "https://krealabs.fr/calculateur",
    type: "website",
  },
};

export default async function CalculateurPage() {
  const t = await getPageTexts(CALCULATOR);
  return (
    <main className="kp">
      <InnerHero label={t.eyebrow} title={rich(t.title, EM_PLAIN)} intro={t.intro} className="!pb-[clamp(48px,5vw,88px)]" />

      <section className="pb-[clamp(96px,10vw,176px)]" aria-label="Estimation">
        <div className="kp-wrap">
          <QuoteCalculator />
        </div>
      </section>

      {/* Where the estimate comes from, on Prairie */}
      <section className="kp-prairie kp-section" aria-labelledby="calc-method-title">
        <div className="kp-wrap kp-grid gap-y-10">
          <div className="col-span-12 lg:col-span-5" data-scroll data-reveal="up">
            <SectionLabel n="05">{t.methodEyebrow}</SectionLabel>
            <h2 id="calc-method-title" className="kp-h2 mt-8">
              {rich(t.methodTitle, EM_PLAIN)}
            </h2>
          </div>
          <div className="col-span-12 space-y-6 lg:col-span-6 lg:col-start-7 lg:pt-4" data-scroll data-reveal="up">
            <p className="kp-body">{rich(t.methodText1)}</p>
            <p className="kp-body">{rich(t.methodText2)}</p>
            <p className="kp-body">{rich(t.methodText3)}</p>
          </div>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
