import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { LocalFaq, LocalHeading, LocalHero, LocalList, SectionLabel } from "@/components/local/premium";
import { SectorLinks } from "@/components/local/sector-links";
import { ServiceCta } from "@/components/services/service-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { FAQSchema } from "@/components/seo/faq-schema";
import type { SectorData } from "@/lib/sectors";
import { getSectors } from "@/lib/content/local";

import "../premium-local.css";

interface PageProps {
  params: Promise<{ secteur: string }>;
}

export async function generateStaticParams() {
  return Object.keys(await getSectors()).map((secteur) => ({ secteur }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { secteur } = await params;
  const data = (await getSectors())[secteur];
  if (!data) return {};

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: `https://krealabs.fr/agence-web-rouen/${secteur}`,
    },
    openGraph: {
      title: `${data.title} - Krealabs`,
      description: data.description,
      url: `https://krealabs.fr/agence-web-rouen/${secteur}`,
      type: "website",
    },
  };
}

export default async function AgenceWebRouenSecteurPage({
  params,
}: PageProps) {
  const { secteur } = await params;
  const sectors = await getSectors();
  const data: SectorData | undefined = sectors[secteur];
  if (!data) notFound();

  const baseUrl = "https://krealabs.fr";

  return (
    <main className="kp kpl">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: baseUrl },
          { name: "Agence web Rouen", url: `${baseUrl}/agence-web-rouen` },
          {
            name: data.title,
            url: `${baseUrl}/agence-web-rouen/${data.slug}`,
          },
        ]}
      />
      <FAQSchema
        items={data.faq.map((f) => ({
          question: f.question,
          answer: f.answer,
        }))}
      />

      {/* HERO: title and buttons in the first screen */}
      <LocalHero
        back={{ label: "Agence web à Rouen", href: "/agence-web-rouen" }}
        label={`Rouen 76000 · ${data.namePlural}`}
        title={<>Agence web pour {data.namePlural} à Rouen et en Normandie.</>}
        primary={{ label: "Parler de mon projet", href: "/contact" }}
        secondary={{ label: "Voir nos réalisations", href: "/clients" }}
        piece="square"
      />

      {/* INTRO: the long lead, set as an editorial column */}
      <section className="pb-[clamp(72px,8vw,140px)]">
        <div className="kp-wrap kp-grid">
          <p className="kp-body col-span-12 max-w-[68ch] !text-[clamp(19px,1.4vw,22px)] lg:col-span-8 lg:col-start-4">{data.intro}</p>
        </div>
      </section>

      {/* CHALLENGES: a Bocage band, numbered */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="kpl-challenges-title">
        <div className="kp-wrap">
          <LocalHeading n="01" label="Vos enjeux" id="kpl-challenges-title" title={<>Ce qui compte pour les {data.namePlural}.</>} />
          <LocalList items={data.challenges} />
        </div>
      </section>

      {/* FEATURES: what the site would hold */}
      <section className="kp-section" aria-labelledby="kpl-features-title">
        <div className="kp-wrap">
          <LocalHeading n="02" label="Ce que nous proposons" id="kpl-features-title" title="Un site pensé pour votre métier." />
          <LocalList as="dl" items={data.features} />
        </div>
      </section>

      {/* STACK: a recommendation, written as one */}
      <section className="kp-prairie kp-section" aria-labelledby="kpl-stack-label">
        <div className="kp-wrap kp-grid gap-y-10">
          <SectionLabel n="03" className="col-span-12 lg:col-span-3 lg:pt-3">
            <span id="kpl-stack-label">Notre recommandation</span>
          </SectionLabel>
          <div className="col-span-12 lg:col-span-9">
            <blockquote className="kpl-quote">{data.recommendedStack}</blockquote>
            <ul className="mt-10 flex flex-col gap-x-10 gap-y-1 sm:flex-row sm:flex-wrap">
              <li>
                <Link href="/services/wordpress" className="kp-link kp-body">Notre offre WordPress<ArrowRight className="size-4" aria-hidden /></Link>
              </li>
              <li>
                <Link href="/services/developpement-web" className="kp-link kp-body">Développement sur mesure<ArrowRight className="size-4" aria-hidden /></Link>
              </li>
              <li>
                <Link href="/services/performance-seo" className="kp-link kp-body">Performance &amp; SEO<ArrowRight className="size-4" aria-hidden /></Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="kp-section" aria-labelledby="kpl-faq-title">
        <div className="kp-wrap">
          <LocalHeading n="04" label="Questions fréquentes" id="kpl-faq-title" title={<>Vos questions, {data.namePlural}.</>} />
          <div className="kp-grid">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <LocalFaq items={data.faq} />
            </div>
          </div>
        </div>
      </section>

      <SectorLinks
        sectors={sectors}
        current={data.slug}
        eyebrow="Autres métiers"
        tone="prairie"
        title="Nous accompagnons aussi ces activités à Rouen."
      />

      <ServiceCta
        title={`Démarrons votre projet ${data.name}.`}
        description={`Vous êtes ${data.name === "e-commerce" ? "porteur d'un projet e-commerce" : `gérant ${data.nameLabeled === "les e-commerces" ? "d'un e-commerce" : "d'" + data.nameLabeled.replace("les ", "")}`} à Rouen ou en Normandie ? Premier rendez-vous offert pour cadrer votre projet - en présentiel ou en visio.`}
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}
