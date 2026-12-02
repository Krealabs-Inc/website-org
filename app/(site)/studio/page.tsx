import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { rich } from "@/components/ui/rich";
import { FAQSchema } from "@/components/seo/faq-schema";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { StudioDemo } from "@/components/studio/studio-section";
import { getPageTexts } from "@/lib/content/pages";
import { STUDIO_PAGE } from "@/lib/page-texts/studio";
import { STUDIO_URL } from "@/lib/studio";
import { EM_PLAIN, NumberedFaq, SectionHead, SectionLabel } from "../legal/_components/inner";

export const metadata: Metadata = {
  title: "KreaStudio : maquette gratuite de votre site en quelques minutes",
  description:
    "Décrivez votre projet de site ou d’application en cinq minutes : KreaStudio génère une première maquette à parcourir, avec deux retouches incluses. Gratuit, sans engagement, par l’agence web Krealabs à Rouen.",
  alternates: { canonical: "https://krealabs.fr/studio" },
  openGraph: {
    title: "KreaStudio - Voyez votre site avant de le commander",
    description:
      "Un questionnaire guidé, une maquette générée en quelques minutes, deux retouches incluses. Gratuit et sans engagement.",
    url: "https://krealabs.fr/studio",
    type: "website",
  },
};

/** Every call to action on this page opens the tool itself. */
function StudioButton({ label, className }: { label: string; className?: string }) {
  return (
    <Button size="lg" asChild className={className}>
      <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight aria-hidden />
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
    </Button>
  );
}

export default async function StudioPage() {
  const t = await getPageTexts(STUDIO_PAGE);
  return (
    <main className="kp">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "https://krealabs.fr" },
          { name: "KreaStudio", url: "https://krealabs.fr/studio" },
        ]}
      />

      {/* 01 — Opening: the promise on the left, the demo on the right */}
      <section className="ki-hero">
        <div className="kp-wrap kp-grid items-center gap-y-16">
          <div className="col-span-12 lg:col-span-6 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 className="kp-h1 ki-title ki-title--md mt-8">{rich(t.title, EM_PLAIN)}</h1>
            <p className="kp-body mt-8 max-w-[52ch]">{t.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <StudioButton label={t.cta} />
              <Button size="lg" variant="outline" asChild>
                <Link href="#etapes">{t.heroSecondary}</Link>
              </Button>
            </div>
            <p className="kp-caption kp-muted mt-6">{t.reassurance}</p>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <StudioDemo />
          </div>
        </div>
      </section>

      {/* 02 — Steps, on a Bocage band */}
      <section id="etapes" className="kp-bocage kl-expressif kp-section scroll-mt-20" aria-labelledby="studio-steps-title">
        <div className="kp-wrap">
          <SectionHead n="02" label={t.stepsEyebrow} id="studio-steps-title" title={rich(t.stepsTitle, EM_PLAIN)} />
          <ol className="kp-grid mt-[clamp(64px,7vw,120px)] gap-y-10" data-scroll data-reveal="stagger">
            {t.steps.map((step, i) => (
              <li key={step.title} className="col-span-12 border-t border-[rgba(247,246,242,0.3)] pt-6 md:col-span-6 lg:col-span-3">
                <p className="kp-label">{String(i + 1).padStart(2, "0")}</p>
                <p className="kp-h3 mt-6">{step.title}</p>
                <p className="kp-body mt-3">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-[clamp(56px,6vw,96px)]">
            <StudioButton label={t.cta} />
          </div>
        </div>
      </section>

      {/* 03 — What you receive: an editorial list */}
      <section className="kp-section" aria-labelledby="studio-features-title">
        <div className="kp-wrap">
          <SectionHead n="03" label={t.featuresEyebrow} id="studio-features-title" title={rich(t.featuresTitle, EM_PLAIN)} />
          <ul className="ki-list ki-list--split mt-[clamp(56px,6vw,104px)]" data-scroll data-reveal="stagger">
            {t.features.map((f, i) => (
              <li key={f.title}>
                <span className="kp-label">{String(i + 1).padStart(2, "0")}</span>
                <p className="kp-h3">{f.title}</p>
                <p className="kp-body col-start-2 lg:col-start-auto">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — Honest: what the mockup is and is not, on Prairie */}
      <section className="kp-prairie kp-section" aria-labelledby="studio-honest-title">
        <div className="kp-wrap kp-grid gap-y-14">
          <div className="col-span-12 lg:col-span-5" data-scroll data-reveal="up">
            <SectionLabel n="04">{t.honestEyebrow}</SectionLabel>
            <h2 id="studio-honest-title" className="kp-h2 mt-8">
              {rich(t.honestTitle, EM_PLAIN)}
            </h2>
            <p className="kp-body mt-8">{t.honestText}</p>
          </div>
          <div className="col-span-12 grid gap-12 md:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:self-end" data-scroll data-reveal="up">
            {[
              { title: "Ce qu’elle est", items: t.honestIs },
              { title: "Ce qu’elle n’est pas", items: t.honestIsNot },
            ].map((col) => (
              <div key={col.title}>
                <p className="kp-h3">{col.title}</p>
                <ul className="mt-6 border-t border-[var(--kl-encre)]">
                  {col.items.map((x) => (
                    <li key={x.label} className="kp-body border-b border-[var(--kl-encre)] py-4">
                      {x.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Questions */}
      <FAQSchema items={t.faq} />
      <section className="kp-section" aria-labelledby="studio-faq-title">
        <div className="kp-wrap">
          <SectionHead n="05" label={t.faqEyebrow} id="studio-faq-title" title={rich(t.faqTitle, EM_PLAIN)} />
          <div className="kp-grid mt-[clamp(48px,5vw,88px)]">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4" data-scroll data-reveal="up">
              <NumberedFaq items={t.faq.map((q) => ({ key: q.question, question: q.question, answer: q.answer }))} />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — Closing call to action, full-width Bocage band */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="studio-cta-title">
        <div className="kp-wrap kp-grid items-end gap-y-12" data-scroll data-reveal="stagger">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel n="06">{t.ctaEyebrow}</SectionLabel>
            <h2 id="studio-cta-title" className="kp-h1 mt-8 !text-[clamp(48px,6.4vw,104px)]">
              {rich(t.ctaTitle, EM_PLAIN)}
            </h2>
            <p className="kp-body mt-8 max-w-[56ch]">{t.ctaText}</p>
          </div>
          <div className="col-span-12 flex flex-col gap-3 lg:col-span-4">
            <StudioButton label={t.cta} className="w-full whitespace-normal text-center" />
            <Button size="lg" variant="outline" asChild className="w-full whitespace-normal text-center">
              <Link href="/contact">
                {t.ctaSecondary}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
