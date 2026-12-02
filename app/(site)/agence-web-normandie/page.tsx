import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { rich } from "@/components/ui/rich";
import { SectorLinks } from "@/components/local/sector-links";
import { LocalFaq, LocalHeading, LocalHero, LocalIndex, LocalRows } from "@/components/local/premium";
import { DeviceStage } from "@/components/home/premium/device-stage";
import { FAQSchema } from "@/components/seo/faq-schema";
import { getProjects } from "@/lib/content/projects";
import { PageCta } from "@/components/services/page-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { getCities, getSectors } from "@/lib/content/local";
import { getPageTexts } from "@/lib/content/pages";
import { NORMANDY } from "@/lib/page-texts/normandy";

import "../agence-web-rouen/premium-local.css";

/** Projects shown (same selection as before, in the projects list order); all three have real captures in public/projects. */
const WORK = ["traversia", "pas-de-serie", "main-verte"];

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
  const [t, cities, sectors, projects] = await Promise.all([getPageTexts(NORMANDY), getCities(), getSectors(), getProjects()]);
  const work = projects.filter((p) => WORK.includes(p.slug));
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
    <main className="kp kpl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <BreadcrumbSchema items={[{ name: "Accueil", url: BASE }, { name: "Agence web Normandie", url: URL }]} />

      {/* HERO */}
      <LocalHero
        label={<>01 — {t.heroEyebrow}</>}
        title={rich(t.heroTitle)}
        text={t.heroText}
        primary={{ label: t.ctaPrimary, href: "/contact" }}
        secondary={{ label: "Voir nos réalisations", href: "/clients" }}
        piece="disc"
      />

      {/* CITIES: one door per town page */}
      <section className="kp-prairie kp-section" aria-labelledby="kpl-cities-title">
        <div className="kp-wrap">
          <LocalHeading n="02" label={t.citiesEyebrow} id="kpl-cities-title" title={rich(t.citiesTitle)}>
            <p className="kp-body mt-8 max-w-[62ch]">{t.citiesText}</p>
          </LocalHeading>
          <LocalIndex
            items={list.map((c) => ({
              href: c.path,
              name: `Agence web ${c.cityArticle}`,
              meta: `${c.department} · ${c.distanceFromRouen === 0 ? "notre base" : `${c.distanceFromRouen} km de Rouen`}`,
            }))}
          />
        </div>
      </section>

      {/* SERVICES: a Bocage band */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="kpl-services-title">
        <div className="kp-wrap">
          <LocalHeading n="03" label={t.servicesEyebrow} id="kpl-services-title" title={rich(t.servicesTitle)} />
          <LocalRows items={t.services} />
        </div>
      </section>

      <SectorLinks sectors={sectors} title="Un site pensé pour votre métier." />

      {/* WORK: real captures of the sites */}
      <section id="realisations" className="kp-section !pt-0" aria-labelledby="kpl-work-title">
        <div className="kp-wrap">
          <div className="kp-grid mb-[clamp(48px,6vw,96px)] items-end gap-y-6 border-t border-[var(--kl-encre)] pt-[clamp(72px,8vw,140px)]" data-scroll data-reveal="up">
            <p className="kp-label col-span-12 lg:col-span-3 lg:self-start lg:pt-4">{t.projectsEyebrow}</p>
            <div className="col-span-12 lg:col-span-9">
              <h2 id="kpl-work-title" className="kp-h2">
                {rich(t.projectsTitle)}
              </h2>
            </div>
          </div>
          <ul className="kp-grid gap-y-16">
            {work.map((p, i) => (
              <li key={p.slug} className={i === 0 ? "col-span-12" : "col-span-12 md:col-span-6"}>
                <Link href={`/clients#${p.slug}`} className="kp-case group block">
                  <DeviceStage
                    slug={p.slug}
                    name={p.name}
                    className={`kp-plain ${i === 0 ? "" : "!aspect-[16/11]"}`}
                    sizes={i === 0 ? "(min-width: 1024px) 85vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
                  />
                  <div className="mt-6 grid gap-3 lg:grid-cols-12 lg:gap-x-8">
                    <p className="kp-label lg:col-span-12">
                      {String(i + 1).padStart(2, "0")} · {p.sector} · {p.format}
                    </p>
                    <h3 className={i === 0 ? "kp-h2 !text-[clamp(36px,3.6vw,60px)] lg:col-span-5" : "kp-h3 lg:col-span-12"}>{p.name}</h3>
                    <p className={`kp-body ${i === 0 ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-12"}`}>{p.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Button size="lg" variant="outline" className="mt-[clamp(56px,6vw,96px)]" asChild>
            <Link href="/clients">
              Voir toutes les réalisations
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      {/* FAQ (the FAQPage schema is emitted here, as ServiceFAQ did) */}
      <FAQSchema items={t.faq} />
      <section className="kp-prairie kp-section" aria-labelledby="kpl-faq-title">
        <div className="kp-wrap">
          <LocalHeading n="04" label="Questions fréquentes" id="kpl-faq-title" title={rich(t.faqTitle)} />
          <div className="kp-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <LocalFaq items={t.faq} />
            </div>
          </div>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
