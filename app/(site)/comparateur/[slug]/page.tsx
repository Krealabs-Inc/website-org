import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ServiceCta } from "@/components/services/service-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { FAQSchema } from "@/components/seo/faq-schema";
import {
  COMPARATORS,
  COMPARATOR_SLUGS,
  type ComparatorData,
} from "@/lib/comparators";
import { NumberedFaq, SectionHead, SectionLabel } from "../../legal/_components/inner";

const BASE_URL = "https://krealabs.fr";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COMPARATOR_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = COMPARATORS[slug];
  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `${BASE_URL}/comparateur/${slug}` },
    openGraph: {
      title: `${data.title} - Krealabs`,
      description: data.description,
      url: `${BASE_URL}/comparateur/${slug}`,
      type: "article",
    },
  };
}

export default async function ComparatorPage({ params }: PageProps) {
  const { slug } = await params;
  const data: ComparatorData | undefined = COMPARATORS[slug];
  if (!data) notFound();
  const score = {
    a: data.criteria.filter((c) => c.winner === "a").length,
    b: data.criteria.filter((c) => c.winner === "b").length,
    tie: data.criteria.filter((c) => !c.winner || c.winner === "tie").length,
  };

  const nameOf = (w?: string) => (w === "a" ? data.a.name : w === "b" ? data.b.name : null);

  return (
    <main className="kp">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: BASE_URL },
          { name: "Comparateurs", url: `${BASE_URL}/comparateur` },
          { name: data.title, url: `${BASE_URL}/comparateur/${slug}` },
        ]}
      />
      <FAQSchema items={data.faq} />

      {/* HERO: the two tools face to face, the score in very large type */}
      <section className="ki-hero">
        <div className="kp-wrap">
          <Link href="/comparateur" className="ki-back">
            <ArrowLeft className="size-4" aria-hidden />
            Tous les comparatifs
          </Link>
          <div className="kp-rise mt-10">
            <SectionLabel n="01">Comparatif</SectionLabel>
            <h1 className="kp-h1 ki-title mt-8">
              {data.a.name} <span className="kp-muted" aria-hidden>vs</span>
              <span className="sr-only">ou</span> {data.b.name}
              <span className="sr-only"> : le comparatif</span>
            </h1>
          </div>

          <div className="kp-grid mt-[clamp(56px,6vw,104px)] gap-y-10">
            {[
              { side: data.a, score: score.a, key: "a" },
              { side: data.b, score: score.b, key: "b" },
            ].map((x) => (
              <div key={x.key} className="ki-rule col-span-12 pt-6 md:col-span-6">
                <p className="kp-label">{x.side.name}</p>
                <p className="ki-score mt-8 text-[var(--kl-bocage)]">{x.score}</p>
                <p className="kp-body mt-6 max-w-[44ch]">{x.side.tagline}</p>
              </div>
            ))}
          </div>
          <p className="kp-caption kp-muted mt-8">
            Critères gagnés sur {data.criteria.length}
            {score.tie > 0 ? ` · ${score.tie} à égalité` : ""}
          </p>
          <div className="kp-grid mt-[clamp(48px,5vw,88px)]">
            <p className="kp-body col-span-12 lg:col-span-8 lg:col-start-5">{data.intro}</p>
          </div>
        </div>
      </section>

      {/* DUELS: one row per criterion */}
      <section className="kp-section !pt-[clamp(64px,7vw,120px)]" aria-labelledby="duels-title">
        <div className="kp-wrap">
          <SectionHead n="02" label="Critère par critère" id="duels-title" title={`${data.criteria.length} duels.`} />
          <div className="mt-[clamp(48px,5vw,88px)] hidden lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)] lg:gap-8" aria-hidden>
            <span />
            <span className="kp-label">{data.a.name}</span>
            <span className="kp-label">{data.b.name}</span>
          </div>
          <ol className="ki-duels mt-6">
            {data.criteria.map((c) => (
              <li key={c.label} className="ki-duel">
                <div>
                  <h3 className="kp-h3">{c.label}</h3>
                  <p className="ki-duel-win">{nameOf(c.winner) ? `Avantage ${nameOf(c.winner)}` : "Égalité"}</p>
                </div>
                <p className="ki-duel-side">
                  <span className="kp-label mb-2 block lg:hidden">{data.a.name}</span>
                  {c.a}
                </p>
                <p className="ki-duel-side">
                  <span className="kp-label mb-2 block lg:hidden">{data.b.name}</span>
                  {c.b}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* USE CASES on a Bocage band: if you..., choose... */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="cases-title">
        <div className="kp-wrap">
          <SectionHead n="03" label="Selon votre projet" id="cases-title" title="Si votre projet est…" />
          <ul className="ki-list mt-[clamp(56px,6vw,104px)]">
            {data.useCases.map((uc, i) => (
              <li key={uc.label} className="lg:!grid-cols-[3.5rem_minmax(0,6fr)_minmax(0,5fr)] lg:!gap-8">
                <span className="kp-label">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="kp-h3">{uc.label}</h3>
                  <p className="kp-body mt-3">{uc.description}</p>
                </div>
                <div className="col-start-2 lg:col-start-auto">
                  <p className="ki-row-name ki-row-name--sm">→ {uc.winner === "a" ? data.a.name : data.b.name}</p>
                  <p className="kp-body mt-4">{uc.reasoning}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VERDICT */}
      <section className="kp-section" aria-labelledby="verdict-title">
        <div className="kp-wrap kp-grid gap-y-8">
          <div className="col-span-12 lg:col-span-3 lg:pt-[0.9em]">
            <SectionLabel n="04">Notre verdict</SectionLabel>
          </div>
          <div className="col-span-12 lg:col-span-8" data-scroll data-reveal="up">
            <h2 id="verdict-title" className="kp-h2">
              {data.a.name} ou {data.b.name} ?
            </h2>
            <p className="kp-body mt-8 max-w-[62ch]">{data.verdict}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link href="/contact">
                  Parler de mon projet
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Voir nos services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="kp-prairie kp-section" aria-labelledby="cmp-faq-title">
        <div className="kp-wrap">
          <SectionHead n="05" label="Questions fréquentes" id="cmp-faq-title" title={`FAQ ${data.a.name} vs ${data.b.name}.`} />
          <div className="kp-grid mt-[clamp(48px,5vw,88px)]">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <NumberedFaq items={data.faq.map((q) => ({ key: q.question, question: q.question, answer: q.answer }))} />
            </div>
          </div>
        </div>
      </section>

      {/* AUTRES COMPARATEURS */}
      <section className="kp-section" aria-labelledby="others-title">
        <div className="kp-wrap">
          <SectionHead n="06" label="Autres comparaisons" id="others-title" title="Voir d’autres choix techniques." />
          <ul className="ki-rows mt-[clamp(48px,5vw,88px)]">
            {COMPARATOR_SLUGS.filter((s) => s !== slug).map((s, i) => {
              const other = COMPARATORS[s];
              return (
                <li key={s}>
                  <Link href={`/comparateur/${s}`} className="ki-row">
                    <span className="kp-label">{String(i + 1).padStart(2, "0")}</span>
                    <span className="ki-row-name ki-row-name--sm">
                      {other.a.name} vs {other.b.name}
                      <span className="sr-only"> : lire le comparatif</span>
                    </span>
                    <ArrowUpRight className="size-6" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ServiceCta
        title="Toujours indécis ?"
        description="Premier échange offert pour cadrer le bon choix technique selon votre projet, votre équipe, votre budget. En présentiel à Rouen ou en visio."
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}
