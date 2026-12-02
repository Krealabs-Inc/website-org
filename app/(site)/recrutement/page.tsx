import { Metadata } from "next";
import Link from "next/link";

import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { RECRUITMENT } from "@/lib/page-texts/recruitment";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/home/premium/fill";

/** Inner pages carry no accented word: emphasis from the CMS renders as plain text. */
const plain = (text: string) => rich(text, "[font-weight:inherit]");

export const metadata: Metadata = {
  title: "Recrutement : nous ne recrutons pas",
  description:
    "Krealabs, agence web à Rouen, ne recrute pas pour le moment : ni CDI, ni stage, ni alternance, ni association avec des freelances. Merci de ne pas envoyer de candidature spontanée.",
  alternates: { canonical: "https://krealabs.fr/recrutement" },
  openGraph: {
    title: "Recrutement - Krealabs, agence web Rouen",
    description:
      "Nous ne recrutons pas pour le moment, ni salariés ni freelances.",
    url: "https://krealabs.fr/recrutement",
    type: "website",
  },
};

export default async function RecrutementPage() {
  const t = await getPageTexts(RECRUITMENT);
  return (
    <main className="kp">
      {/* HERO: the honest count */}
      <section className="pt-32 pb-[var(--kl-section)] md:pt-40" aria-labelledby="hire-title">
        <div className="kp-wrap kp-grid items-end gap-y-12">
          <div className="col-span-12 lg:col-span-8 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 id="hire-title" className="kp-h1 mt-8">{plain(t.title)}</h1>
            <p className="kp-body mt-8 max-w-[60ch]">{t.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button size="lg" asChild className="whitespace-normal text-center">
                <Link href="/contact">
                  {t.cta}
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/equipe">{t.secondary}</Link>
              </Button>
            </div>
          </div>
          {/* Open positions: none. */}
          <p className="col-span-12 lg:col-span-3 lg:col-start-10 lg:text-right" aria-hidden>
            <span className="block text-[clamp(160px,18vw,280px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-[var(--kl-bocage)]">0</span>
          </p>
        </div>
      </section>

      {/* WHAT WE DON'T DO: on a Prairie band, numbered */}
      <section className="kp-prairie kp-section" aria-labelledby="hire-points-title">
        <div className="kp-wrap">
          <h2 id="hire-points-title" className="kp-label" data-scroll data-reveal="up">
            <span>02</span>
            <span aria-hidden>—</span>
            <span>{t.pointsIntro}</span>
          </h2>
          <ol className="mt-[clamp(40px,5vw,72px)] border-t border-[var(--kl-encre)]" data-scroll data-reveal="stagger">
            {t.points.map((point, i) => (
              <li key={point.title} className="kp-grid items-baseline gap-y-3 border-b border-[var(--kl-encre)] py-[clamp(28px,3vw,48px)]">
                <span className="kp-label col-span-12 tabular-nums lg:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="col-span-12 text-[clamp(28px,3.4vw,52px)] font-bold leading-[1.04] tracking-[-0.035em] text-balance lg:col-span-6">{point.title}</h3>
                <p className="kp-body col-span-12 lg:col-span-4">{point.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FOR COMPANIES: the closing Bocage band */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="hire-apply-title">
        <div className="kp-wrap kp-grid items-end gap-y-12" data-scroll data-reveal="stagger">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel n="03">{t.applyEyebrow}</SectionLabel>
            <h2 id="hire-apply-title" className="kp-h1 mt-8 !text-[clamp(48px,6.4vw,104px)]">{plain(t.applyTitle)}</h2>
            <p className="kp-body mt-8 max-w-[60ch]">{rich(t.applyText1)}</p>
            <p className="kp-body mt-4 max-w-[60ch]">{rich(t.applyText2)}</p>
          </div>
          <div className="col-span-12 flex flex-col gap-3 lg:col-span-4">
            <Button size="lg" asChild className="w-full whitespace-normal text-center">
              <Link href="/contact">
                {t.applyCta}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full whitespace-normal text-center">
              <Link href="/studio">{t.applySecondary}</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
