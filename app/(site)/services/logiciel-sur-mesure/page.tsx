import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Boxes, Building2, Layers, PlugZap, Sparkles, RefreshCw } from "lucide-react";

import { ProjectSelection } from "@/components/projects/project-selection";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ServiceHero } from "@/components/services/service-hero";
import { ServiceMethod } from "@/components/services/service-method";
import { ServiceFAQ } from "@/components/services/service-faq";
import { PageCta } from "@/components/services/page-cta";
import { ServiceSchema } from "@/components/seo/service-schema";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_SOFTWARE } from "@/lib/page-texts/service-software";

const URL = "https://krealabs.fr/services/logiciel-sur-mesure";

export const metadata: Metadata = {
  title: "Éditeur de logiciels à Rouen : logiciel sur mesure",
  description:
    "Krealabs, éditeur de logiciels à Rouen : logiciel métier sur mesure, plateforme SaaS, portail client et automatisations pour les entreprises de Normandie. Devis gratuit sous 24h.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Éditeur de logiciels sur mesure à Rouen | Krealabs",
    description: "Logiciel métier, SaaS, portail client : des logiciels construits autour de votre façon de travailler, en Normandie.",
    url: URL,
    type: "website",
  },
};

const FEATURE_ICONS = [Building2, Layers, Boxes, PlugZap, Sparkles, RefreshCw];

export default async function LogicielSurMesurePage() {
  const t = await getPageTexts(SERVICE_SOFTWARE);
  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      <ServiceSchema
        name="Développement de logiciels sur mesure"
        description="Éditeur de logiciels à Rouen : conception, développement et maintenance de logiciels métier, plateformes SaaS, portails clients et automatisations pour les entreprises de Normandie."
        url={URL}
        serviceType="Développement de logiciel sur mesure"
        priceRange="€€€"
        offers={t.features.map((f) => ({ name: f.title }))}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: "https://krealabs.fr" },
          { name: "Services", url: "https://krealabs.fr/services" },
          { name: "Logiciel sur mesure", url: URL },
        ]}
      />

      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "#nos-logiciels" }}
        shape="octahedron"
      />

      {/* OUR OWN SOFTWARE: why "éditeur" is earned */}
      <section id="nos-logiciels" className="section-y border-t border-[var(--border)] scroll-mt-24">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow number="02" className="mb-6">{t.productsEyebrow}</Eyebrow>
            <h2 className="text-h1">{rich(t.productsTitle)}</h2>
            <p className="text-body text-[var(--muted-foreground)] mt-6">{t.productsText}</p>
          </div>
          <ul className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {t.products.map((p) => {
              const external = p.href.startsWith("http");
              return (
                <li key={p.name} className="bg-[var(--background)]">
                  <Link
                    href={p.href}
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                    className="group flex h-full flex-col gap-4 p-8 transition-colors hover:bg-[var(--surface)]"
                  >
                    <span className="text-caption text-[var(--muted-foreground)]">{p.kicker}</span>
                    <span className="flex items-center justify-between gap-3 text-h3">
                      {p.name}
                      <ArrowUpRight className="size-5 shrink-0 text-[var(--accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="text-body-sm text-[var(--muted-foreground)]">{p.description}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* WHAT WE BUILD */}
      <section className="section-y border-t border-[var(--border)]">
        <Container>
          <div className="mb-12 max-w-3xl" data-scroll data-reveal="up">
            <Eyebrow number="03" className="mb-6">{t.featuresEyebrow}</Eyebrow>
            <h2 className="text-h1">{rich(t.featuresTitle)}</h2>
            <p className="text-body text-[var(--muted-foreground)] mt-6">{t.featuresText}</p>
          </div>
          <div className="bento" data-scroll data-reveal="stagger">
            {t.features.map((f, i) => {
              const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
              return (
                <article key={f.title} className="bento-tile">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--accent-subtle)] text-[var(--accent)]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-h3">{f.title}</h3>
                    <p className="text-body-sm text-[var(--muted-foreground)] mt-3 max-w-md">{f.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <ServiceMethod number="04" title={rich(t.methodTitle)} intro={<p>{t.methodText}</p>} steps={t.steps} />

      <ProjectSelection slugs={["iliass", "ardoise"]} eyebrow={t.projectsEyebrow} title={rich(t.projectsTitle)} />

      <ServiceFAQ title={rich(t.faqTitle)} items={t.faq} />

      <PageCta t={t} />
    </main>
  );
}
