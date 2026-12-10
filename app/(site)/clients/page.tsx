import { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { SectionLabel } from "@/components/home/premium/fill";
import { DeviceStage } from "@/components/home/premium/device-stage";
import { AmbientVideo } from "@/components/media/ambient-video";
import { getPageTexts } from "@/lib/content/pages";
import { CLIENTS } from "@/lib/page-texts/clients";
import { getProjects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Réalisations d’une agence web à Rouen",
  description: "Leur situation, ce qui a été fait, ce que ça change : ILIASS (UniLaSalle), Main Verte, Pas de Série, Méli-Mélo Studio, les concepts MBE Bihorel et Projectyon et notre produit Ardoise. Agence web à Rouen, développement web en Normandie.",
  alternates: { canonical: "https://krealabs.fr/clients" },
  openGraph: {
    title: "Des besoins différents, des réponses concrètes — Krealabs, agence web Rouen",
    description: "Cinq réalisations, un concept de refonte et notre propre produit : pour chacun, la situation de départ, ce qui a été fait et ce que ça change.",
    url: "https://krealabs.fr/clients",
    type: "website",
  },
};

/** Inner pages carry no accented word: emphasis from the CMS renders as plain text. */
const plain = (text: string) => rich(text, "[font-weight:inherit]");
const nn = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Réalisations. Hero and index on Ivoire, the index of projects on a
 * Bocage band, then one case study per project in large format (its real
 * captures first), alternating Ivoire and Prairie bands. The #slug anchors
 * are linked from the home and service pages.
 */
export default async function ClientsPage() {
  const projects = await getProjects();
  const t = await getPageTexts(CLIENTS);
  return (
    <main className="kp">
      {/* The projects as a list of works by Krealabs (CollectionPage + ItemList). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://krealabs.fr/clients#page",
            url: "https://krealabs.fr/clients",
            name: "Réalisations de Krealabs, agence web à Rouen",
            inLanguage: "fr-FR",
            isPartOf: { "@id": "https://krealabs.fr/#website" },
            about: { "@id": "https://krealabs.fr/#organization" },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `https://krealabs.fr/clients#${p.slug}`,
                item: {
                  "@type": "CreativeWork",
                  name: p.name,
                  description: p.summary,
                  genre: p.sector,
                  ...(p.url ? { sameAs: p.url } : {}),
                  image: `https://krealabs.fr/projects/${p.slug}-desktop.webp`,
                  creator: { "@id": "https://krealabs.fr/#organization" },
                },
              })),
            },
          }),
        }}
      />
      {/* HERO */}
      <section className="pt-32 pb-[clamp(72px,8vw,140px)] md:pt-40" aria-labelledby="clients-title">
        <div className="kp-wrap kp-grid items-end gap-y-10">
          <div className="col-span-12 lg:col-span-8 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 id="clients-title" className="kp-h1 mt-8">
              {plain(t.title)}
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="kp-body max-w-[52ch]">{t.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <a href="#fiches">
                  {t.casesEyebrow}
                  <ArrowDown aria-hidden />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">{t.ctaPrimary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* INDEX: every project, one line each, leading to its case study */}
      <section id="fiches" className="kp-bocage kl-expressif kp-section scroll-mt-20" aria-labelledby="clients-cases-title">
        <div className="kp-wrap">
          <div className="kp-grid items-end gap-y-6" data-scroll data-reveal="up">
            <SectionLabel n="02" className="col-span-12 lg:col-span-3">
              {t.casesEyebrow}
            </SectionLabel>
            <h2 id="clients-cases-title" className="kp-h2 col-span-12 lg:col-span-9">
              {plain(t.casesTitle)}
            </h2>
          </div>
          <ol className="mt-[clamp(56px,6vw,104px)] border-t border-[var(--kl-prairie)]/40">
            {projects.map((p, i) => (
              <li key={p.slug} className="border-b border-[var(--kl-prairie)]/40">
                <a
                  href={`#${p.slug}`}
                  className="group grid min-h-[44px] grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 md:grid-cols-[4rem_minmax(0,1.3fr)_minmax(0,1fr)_auto] md:py-7"
                >
                  <span className="kp-label tabular-nums">{nn(i)}</span>
                  <span className="text-[clamp(26px,3.2vw,48px)] font-bold leading-none tracking-[-0.03em] transition-transform duration-500 ease-[var(--kl-ease-out)] group-hover:translate-x-2">
                    {p.name}
                  </span>
                  <span className="kp-caption kp-muted col-start-2 md:col-start-auto">
                    {p.sector} · {p.format}
                  </span>
                  <ArrowDown className="col-start-3 row-start-1 size-5 md:col-start-auto md:row-start-auto" aria-hidden />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASE STUDIES */}
      {projects.map((p, i) => {
        const prairie = i % 2 === 1;
        return (
          <article
            key={p.slug}
            id={p.slug}
            className={`kp-section scroll-mt-16 ${prairie ? "kp-prairie" : ""}`}
            aria-labelledby={`${p.slug}-name`}
          >
            <div className="kp-wrap">
              <div className="kp-grid mb-[clamp(40px,4vw,64px)] items-end gap-y-6" data-scroll data-reveal="up">
                <div className="col-span-12 lg:col-span-8">
                  <p className="kp-label kp-muted">
                    {nn(i)} · {p.sector}
                  </p>
                  <h2 id={`${p.slug}-name`} className="kp-h2 mt-5">
                    {p.name}
                  </h2>
                </div>
                <div className="col-span-12 flex flex-col items-start gap-1 lg:col-span-4 lg:items-end lg:text-right">
                  <p className="kp-label">{p.format}</p>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kp-link kp-caption"
                      aria-label={`Visiter ${p.name} (nouvel onglet)`}
                    >
                      {p.domain}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  ) : null}
                </div>
              </div>

              {/* The work first: desktop and phone captures, large. */}
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="kp-case block" aria-label={`Visiter ${p.name} (nouvel onglet)`}>
                  <DeviceStage
                    slug={p.slug}
                    name={p.name}
                    sizes="(min-width: 1024px) 70vw, 90vw"
                    className={`kp-plain max-md:!aspect-[4/3.4] ${prairie ? "!bg-[var(--kl-ivoire)]" : ""}`}
                  />
                </a>
              ) : (
                <DeviceStage
                  slug={p.slug}
                  name={p.name}
                  sizes="(min-width: 1024px) 70vw, 90vw"
                  className={`kp-plain !cursor-auto max-md:!aspect-[4/3.4] ${prairie ? "!bg-[var(--kl-ivoire)]" : ""}`}
                />
              )}

              <div className="kp-grid mt-[clamp(48px,5vw,88px)] gap-y-12" data-scroll data-reveal="stagger">
                <h3 className="kp-h3 col-span-12 !text-[clamp(28px,2.8vw,44px)] text-balance lg:col-span-5">{p.title}</h3>
                <dl className="col-span-12 space-y-8 lg:col-span-6 lg:col-start-7">
                  {[
                    [t.labelSituation, p.situation],
                    [t.labelWork, p.work],
                    [t.labelResult, p.result],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <dt className="kp-label">{label}</dt>
                      <dd className="kp-body mt-3">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="kp-grid mt-[clamp(48px,5vw,88px)] items-start gap-y-10" data-scroll data-reveal="up">
                {p.highlights.length > 0 && (
                  <ol className={`col-span-12 border-t border-[var(--kl-encre)] ${p.video ? "lg:col-span-5" : "lg:col-span-6 lg:col-start-7"}`}>
                    {p.highlights.map((h, k) => (
                      <li key={h} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[var(--kl-encre)]/25 py-4">
                        <span className="kp-label tabular-nums">{nn(k)}</span>
                        <span className="kp-body">{h}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {p.video && (
                  <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                    <AmbientVideo
                      src={p.video.src}
                      poster={p.video.poster}
                      label={`Animation : le projet ${p.name}`}
                      transcript={p.video.transcript}
                    />
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}

      <PageCta t={t} />
    </main>
  );
}
