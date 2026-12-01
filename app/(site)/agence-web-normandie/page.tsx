import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { rich } from "@/components/ui/rich";
import { SectorLinks } from "@/components/local/sector-links";
import { ProjectSelection } from "@/components/projects/project-selection";
import { ServiceFAQ } from "@/components/services/service-faq";
import { PageCta } from "@/components/services/page-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { getCities, getSectors } from "@/lib/content/local";
import { getPageTexts } from "@/lib/content/pages";
import { NORMANDY } from "@/lib/page-texts/normandy";

const BASE = "https://krealabs.fr";
const URL = `${BASE}/agence-web-normandie`;

export const metadata: Metadata = {
  title: "Agence web en Normandie : sites, applications et logiciels",
  description:
    "Agence web en Normandie basée à Rouen : création de sites internet, applications mobiles et logiciels sur mesure pour les entreprises de Seine-Maritime, de l’Eure, du Calvados et de la Manche.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Agence web en Normandie | Krealabs",
    description: "Sites internet, applications mobiles et logiciels sur mesure pour les entreprises normandes.",
    url: URL,
    type: "website",
  },
};

export default async function AgenceWebNormandiePage() {
  const [t, cities, sectors] = await Promise.all([getPageTexts(NORMANDY), getCities(), getSectors()]);
  const list = Object.values(cities).sort((a, b) => a.distanceFromRouen - b.distanceFromRouen);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Agence web en Normandie",
    serviceType: "Création de sites internet, applications et logiciels",
    provider: { "@id": `${BASE}/#organization` },
    areaServed: [
      { "@type": "State", name: "Normandie" },
      ...list.map((c) => ({ "@type": "City", name: c.name })),
    ],
    url: URL,
  };

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <BreadcrumbSchema items={[{ name: "Accueil", url: BASE }, { name: "Agence web Normandie", url: URL }]} />

      {/* HERO */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow number="01" dot className="mb-8">{t.heroEyebrow}</Eyebrow>
            <h1 className="text-display">{rich(t.heroTitle)}</h1>
            <p className="text-body-lg text-[var(--muted-foreground)] mt-8 max-w-2xl">{t.heroText}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href="/contact">
                  {t.ctaPrimary}
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/clients">Voir nos réalisations</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* CITIES: one door per town page */}
      <section className="section-y border-t border-[var(--border)]">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow number="02" className="mb-6">{t.citiesEyebrow}</Eyebrow>
            <h2 className="text-h1">{rich(t.citiesTitle)}</h2>
            <p className="text-body text-[var(--muted-foreground)] mt-6">{t.citiesText}</p>
          </div>
          <ul className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <li key={c.slug} className="bg-[var(--background)]">
                <Link href={c.path} className="group flex h-full items-start justify-between gap-4 p-6 transition-colors hover:bg-[var(--surface)]">
                  <span>
                    <span className="block text-h4">Agence web {c.cityArticle}</span>
                    <span className="mt-1 block text-body-sm text-[var(--muted-foreground)] tabular-nums">
                      {c.department} · {c.distanceFromRouen === 0 ? "notre base" : `${c.distanceFromRouen} km de Rouen`}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-[var(--accent)]" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="section-y border-t border-[var(--border)]">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow number="03" className="mb-6">{t.servicesEyebrow}</Eyebrow>
            <h2 className="text-h1">{rich(t.servicesTitle)}</h2>
          </div>
          <ul className="border-t border-[var(--border-strong)]">
            {t.services.map((s) => (
              <li key={s.href} className="border-b border-[var(--border)]">
                <Link href={s.href} className="group grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-baseline">
                  <span className="text-h3 md:col-span-5 group-hover:underline decoration-[var(--kl-colza)] underline-offset-8">{s.title}</span>
                  <span className="text-body-sm text-[var(--muted-foreground)] md:col-span-6">{s.description}</span>
                  <ArrowRight className="hidden size-5 justify-self-end text-[var(--accent)] md:block md:col-span-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SectorLinks sectors={sectors} title={<>Un site pensé pour <em>votre métier</em>.</>} />

      <ProjectSelection slugs={["traversia", "pas-de-serie", "main-verte"]} eyebrow={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      <ServiceFAQ title={rich(t.faqTitle)} items={t.faq} />

      <PageCta t={t} />
    </main>
  );
}
