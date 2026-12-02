import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/home/premium/fill";
import { BrandPiece } from "@/components/ui/brand-piece";
import { AmbientVideo } from "@/components/media/ambient-video";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { EXPERTISE } from "@/lib/page-texts/expertise";
import { StackTabs } from "@/components/expertise/stack-tabs";

export const metadata: Metadata = {
  title: "Expertise - Savoir-faire & technologies",
  description:
    "Méthodes, savoir-faire et stack technique de l'agence Krealabs à Rouen. Architecture, sécurité, performance, CI/CD, accessibilité - l'ensemble de nos compétences pour réussir vos projets web et mobile.",
  alternates: { canonical: "https://krealabs.fr/expertise" },
  openGraph: {
    title: "Expertise - Savoir-faire & technologies - Krealabs",
    description:
      "Méthodes, savoir-faire et stack technique de l'agence Krealabs à Rouen. Architecture, sécurité, performance, CI/CD, accessibilité - l'ensemble de nos compétences pour réussir vos projets web et mobile.",
    url: "https://krealabs.fr/expertise",
    type: "website",
  },
};

/** Inner pages carry no accented word: emphasis from the CMS renders as plain text. */
const plain = (text: string) => rich(text, "[font-weight:inherit]");

export default async function ExpertisePage() {
  const t = await getPageTexts(EXPERTISE);
  return (
    <main className="kp">
      {/* HERO */}
      <section className="pt-32 pb-[var(--kl-section)] md:pt-40" aria-labelledby="expertise-title">
        <div className="kp-wrap kp-grid items-center gap-y-14">
          <div className="col-span-12 lg:col-span-7 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 id="expertise-title" className="kp-h1 mt-8">{plain(t.title)}</h1>
            <p className="kp-body mt-8 max-w-[60ch]">{t.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <Link href="/contact">
                  {t.heroCta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/equipe">{t.heroSecondary}</Link>
              </Button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <BrandPiece kind="square" />
          </div>
        </div>
      </section>

      {/* THE FILM: four steps, on a Bocage band */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="expertise-video-title">
        <div className="kp-wrap">
          <div className="kp-grid mb-[clamp(48px,5vw,88px)] items-end gap-y-6" data-scroll data-reveal="up">
            <SectionLabel n="02" className="col-span-12 lg:col-span-3">{t.videoEyebrow}</SectionLabel>
            <h2 id="expertise-video-title" className="kp-h2 col-span-12 lg:col-span-9">{plain(t.videoTitle)}</h2>
          </div>
          <div data-scroll data-reveal="up">
            <AmbientVideo
              src="/videos/perso-chantier.mp4"
              poster="/videos/perso-chantier.jpg"
              label="Animation : l’équipe construit un site étape par étape"
              transcript="Votre projet, étape par étape. Un : on cadre ensemble, les blocs du site sont posés. Deux : on dessine votre site. Trois : on le construit, démo après démo. Quatre : le site est en ligne, et on reste là ; une cliente clique sur Demander un devis, la demande est envoyée. Un seul interlocuteur, du devis à la mise en ligne."
            />
          </div>
        </div>
      </section>

      {/* SAVOIR-FAIRE: six skills, numbered */}
      <section className="kp-section" aria-labelledby="expertise-skills-title">
        <div className="kp-wrap">
          <div className="kp-grid items-end gap-y-8" data-scroll data-reveal="up">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel n="03">{t.skillsEyebrow}</SectionLabel>
              <h2 id="expertise-skills-title" className="kp-h2 mt-8">{plain(t.skillsTitle)}</h2>
            </div>
            <p className="kp-body col-span-12 lg:col-span-4 lg:col-start-9">{t.skillsText}</p>
          </div>
          <ol className="kp-grid mt-[clamp(56px,6vw,104px)] gap-y-14" data-scroll data-reveal="stagger">
            {t.skills.map((s, i) => (
              <li key={s.title} className="col-span-12 border-t border-[var(--kl-encre)] pt-6 md:col-span-6 lg:col-span-4">
                <p className="kp-label tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-[clamp(30px,2.8vw,44px)] font-bold leading-[1.04] tracking-[-0.035em]">{s.title}</h3>
                <p className="kp-body mt-4">{s.description}</p>
                <ul className="mt-5 space-y-1">
                  {s.points.split("·").map((p) => p.trim()).filter(Boolean).map((p) => (
                    <li key={p} className="kp-caption font-semibold">{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STACK TECHNIQUE: on a Prairie band */}
      <section className="kp-prairie kp-section" aria-labelledby="expertise-stack-title">
        <div className="kp-wrap">
          <div className="kp-grid mb-[clamp(48px,5vw,80px)] items-end gap-y-8" data-scroll data-reveal="up">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel n="04">{t.stackEyebrow}</SectionLabel>
              <h2 id="expertise-stack-title" className="kp-h2 mt-8">{plain(t.stackTitle)}</h2>
            </div>
            <p className="kp-body col-span-12 lg:col-span-4 lg:col-start-9">{t.stackText}</p>
          </div>
          <StackTabs categories={STACK_CATEGORIES} />
        </div>
      </section>

      {/* MÉTHODOLOGIE */}
      <section className="kp-section" aria-labelledby="expertise-method-title">
        <div className="kp-wrap kp-grid gap-y-12">
          <div className="col-span-12 lg:col-span-4" data-scroll data-reveal="up">
            <SectionLabel n="05">{t.methodEyebrow}</SectionLabel>
            <h2 id="expertise-method-title" className="kp-h2 mt-8">{plain(t.methodTitle)}</h2>
            <p className="kp-body mt-8">{t.methodText}</p>
          </div>
          <ol className="col-span-12 border-t border-[var(--kl-encre)] lg:col-span-7 lg:col-start-6" data-scroll data-reveal="stagger">
            {t.method.map((m, i) => (
              <li key={m.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-[var(--kl-encre)] py-[clamp(24px,2.6vw,40px)] md:grid-cols-[5rem_1fr]">
                <span className="kp-label pt-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="kp-h3">{m.title}</h3>
                  <p className="kp-body mt-3">{m.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STANDARDS: a plain list in large type, no pills */}
      <section className="kp-prairie kp-section !py-[clamp(88px,9vw,160px)]" aria-labelledby="expertise-standards-title">
        <div className="kp-wrap">
          <div data-scroll data-reveal="up">
            <SectionLabel n="06">{t.standardsEyebrow}</SectionLabel>
            <h2 id="expertise-standards-title" className="kp-h2 mt-8 max-w-[18ch]">{plain(t.standardsTitle)}</h2>
          </div>
          <ul className="mt-[clamp(48px,5vw,80px)] grid grid-cols-1 gap-x-[clamp(16px,2vw,32px)] border-t border-[var(--kl-encre)] sm:grid-cols-2 lg:grid-cols-5" data-scroll data-reveal="stagger">
            {t.standards.map((s) => (
              <li key={s.label} className="border-b border-[var(--kl-encre)]/30 py-5 text-[clamp(20px,1.6vw,26px)] font-semibold tracking-[-0.015em]">
                {s.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}


const STACK_CATEGORIES = [
  {
    title: "WordPress (notre spécialité)",
    items: [
      { kind: "CMS", name: "WordPress", tagline: "Thèmes custom, pas de page builders" },
      { kind: "E-commerce", name: "WooCommerce", tagline: "Boutiques en ligne sur mesure" },
      { kind: "Champs", name: "ACF Pro", tagline: "Champs personnalisés robustes" },
      { kind: "SEO", name: "RankMath / Yoast", tagline: "SEO WordPress avancé" },
      { kind: "Performance", name: "WP Rocket", tagline: "Cache + minify" },
      { kind: "Sécurité", name: "Wordfence", tagline: "Pare-feu + scan malwares" },
      { kind: "Headless", name: "WPGraphQL", tagline: "API GraphQL pour Next.js" },
      { kind: "Langages", name: "PHP · MySQL", tagline: "Fondations WordPress" },
    ],
  },
  {
    title: "Frontend (stack moderne)",
    items: [
      { kind: "Framework", name: "Next.js 16", tagline: "App Router, RSC" },
      { kind: "Bibliothèque", name: "React 19", tagline: "Server Components" },
      { kind: "Langage", name: "TypeScript 5", tagline: "Strict mode" },
      { kind: "Style", name: "Tailwind CSS 4", tagline: "Utility-first" },
      { kind: "Animations", name: "Framer Motion", tagline: "Animations fluides" },
      { kind: "UI primitives", name: "Radix UI", tagline: "Accessible, headless" },
      { kind: "Forms", name: "React Hook Form", tagline: "Performant, typé" },
      { kind: "Data fetching", name: "TanStack Query", tagline: "Cache + sync" },
    ],
  },
  {
    title: "Mobile",
    items: [
      { kind: "Framework", name: "React Native", tagline: "iOS & Android" },
      { kind: "Build", name: "Expo / EAS", tagline: "Build cloud, OTA" },
      { kind: "Navigation", name: "Expo Router", tagline: "File-based routing" },
      { kind: "Storage", name: "MMKV", tagline: "Stockage natif rapide" },
    ],
  },
  {
    title: "Backend & base de données",
    items: [
      { kind: "PHP", name: "Laravel / Symfony", tagline: "Pour les API & apps PHP" },
      { kind: "Python", name: "FastAPI / Django", tagline: "Quand Python est requis" },
      { kind: "Runtime", name: "Node.js / Edge", tagline: "Vercel Functions" },
      { kind: "ORM", name: "Prisma", tagline: "Typage strict DB" },
      { kind: "Base SQL", name: "PostgreSQL / MySQL", tagline: "Neon, Supabase, RDS" },
      { kind: "Auth", name: "NextAuth / Lucia", tagline: "Sessions, OAuth" },
      { kind: "Emails", name: "Resend", tagline: "Transactional emails" },
      { kind: "Paiement", name: "Stripe / WooCommerce", tagline: "Selon stack" },
    ],
  },
  {
    title: "Outils & qualité",
    items: [
      { kind: "Versioning", name: "Git + GitHub", tagline: "Reviews systématiques" },
      { kind: "CI/CD", name: "GitHub Actions", tagline: "Build, test, deploy" },
      { kind: "Tests", name: "Vitest / Playwright", tagline: "Unitaires + e2e" },
      { kind: "Monitoring", name: "Sentry", tagline: "Erreurs en production" },
      { kind: "Analytics", name: "Plausible / GA4", tagline: "Trafic & conversions" },
      { kind: "Hébergement", name: "Vercel / AWS", tagline: "Selon les besoins" },
      { kind: "Design", name: "Figma", tagline: "Design system" },
      { kind: "Documentation", name: "Notion / Linear", tagline: "Suivi projet" },
    ],
  },
];


