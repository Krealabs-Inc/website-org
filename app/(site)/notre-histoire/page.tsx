import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Notre histoire - Agence web à Rouen depuis 2025",
  description:
    "Découvrez Krealabs, agence digitale fondée à Rouen le 1er janvier 2025. Notre parcours, nos valeurs, notre méthode artisanale au service des entreprises de Normandie.",
  alternates: { canonical: "https://krealabs.fr/notre-histoire" },
  openGraph: {
    title: "Notre histoire - Agence web à Rouen depuis 2025 - Krealabs",
    description:
      "Découvrez Krealabs, agence digitale fondée à Rouen le 1er janvier 2025. Notre parcours, nos valeurs, notre méthode artisanale au service des entreprises de Normandie.",
    url: "https://krealabs.fr/notre-histoire",
    type: "website",
  },
};

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/home/premium/fill";
import { BrandPiece } from "@/components/ui/brand-piece";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { HISTORY } from "@/lib/page-texts/history";
import { OrganizationSchema } from "@/components/seo/organization-schema";
import { getTeam } from "@/lib/content/team";
import { YearReel } from "@/components/history/year-reel";
import { withTeamCount } from "@/lib/team-count";
/** Inner pages carry no accented word: emphasis from the CMS renders as plain text. */
const plain = (text: string) => rich(text, "[font-weight:inherit]");

export default async function NotreHistoirePage() {
  const team = await getTeam();
  const t = await getPageTexts(HISTORY);
  const teamLine = t.teamLine.includes("{n}") || t.teamLine.includes("{nombre}") || t.teamLine.includes("{Nombre}") ? withTeamCount(t.teamLine, team.length) : `${team.length} ${t.teamLine}`;
  return (
    <main className="kp">
      <OrganizationSchema />
      {/* HERO: the promise, one flat brand piece */}
      <section className="pt-32 pb-[var(--kl-section)] md:pt-40" aria-labelledby="history-title">
        <div className="kp-wrap kp-grid items-end gap-y-14">
          <div className="col-span-12 lg:col-span-8 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 id="history-title" className="kp-h1 mt-8">{plain(t.title)}</h1>
            <p className="kp-body mt-8 max-w-[60ch]">{t.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild>
                <Link href="/contact">
                  {t.cta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/equipe">{t.teamLink}</Link>
              </Button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <BrandPiece kind="quarter" />
          </div>
        </div>
      </section>

      {/* TIMELINE: on a Bocage band, one chapter per year */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="history-timeline-title">
        <div className="kp-wrap">
          <div className="kp-grid mb-[clamp(48px,5vw,88px)] items-end gap-y-6" data-scroll data-reveal="up">
            <SectionLabel n="02" className="col-span-12 lg:col-span-3">{t.timelineEyebrow}</SectionLabel>
            <h2 id="history-timeline-title" className="kp-h2 col-span-12 lg:col-span-9">{plain(t.timelineTitle)}</h2>
          </div>
          <YearReel chapters={t.timeline} />
        </div>
      </section>

      {/* VALUES: a manifesto, one line each */}
      <section className="kp-section" aria-labelledby="history-values-title">
        <div className="kp-wrap">
          <h2 id="history-values-title" className="kp-label" data-scroll data-reveal="up">
            <span>03</span>
            <span aria-hidden>—</span>
            <span>{t.valuesEyebrow}</span>
          </h2>
          <ol className="mt-[clamp(40px,5vw,72px)] border-t border-[var(--kl-encre)]" data-scroll data-reveal="stagger">
            {t.values.map((v, i) => (
              <li key={v.title} className="kp-grid items-baseline gap-y-3 border-b border-[var(--kl-encre)] py-[clamp(28px,3vw,48px)]">
                <p className="kp-label col-span-12 lg:col-span-3">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden>—</span>
                  <span>{v.label}</span>
                </p>
                <p className="col-span-12 text-[clamp(32px,4vw,64px)] font-bold leading-[1.02] tracking-[-0.035em] lg:col-span-5">{v.title}.</p>
                <p className="kp-body col-span-12 lg:col-span-4">{v.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TEAM: a short nod on a Prairie band, the full page lives at /equipe */}
      <section className="kp-prairie kp-section !py-[clamp(88px,9vw,160px)]" aria-labelledby="history-team-title">
        <div className="kp-wrap kp-grid items-center gap-y-10">
          <div className="col-span-12 lg:col-span-5" data-scroll data-reveal="up">
            <SectionLabel n="04">Équipe</SectionLabel>
            <h2 id="history-team-title" className="kp-h2 mt-8">{plain(teamLine)}</h2>
            <Link href="/equipe" className="kp-link kp-body mt-8">
              {t.teamLink}
              <ArrowRight className="size-5" aria-hidden />
            </Link>
          </div>
          <ul className="col-span-12 grid grid-cols-4 gap-3 lg:col-span-6 lg:col-start-7" aria-label="Les associés">
            {team.map((m) => (
              <li key={m.slug}>
                <Link href={`/equipe/${m.slug}`} className="block" aria-label={`${m.name}, ${m.role}`}>
                  <div className="kp-portrait">
                    {m.photo ? (
                      <Image src={m.photo} alt="" fill sizes="(min-width: 1024px) 12vw, 22vw" />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center font-extrabold text-[var(--kl-ivoire)]">{m.initials}</span>
                    )}
                  </div>
                  <span className="kp-caption mt-2 block font-semibold">{m.name.split(" ")[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
