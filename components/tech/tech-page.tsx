import type { ReactNode } from "react";

import { PageCta } from "@/components/services/page-cta";
import { ServiceHero } from "@/components/services/service-hero";
import { Band, NumberedList, SectionHead } from "@/components/services/premium/kit";
import { SectionLabel } from "@/components/home/premium/fill";
import { rich } from "@/components/ui/rich";
interface Item {
  title: string;
  description: string;
}

interface TechTexts {
  kind: string;
  title: string;
  description: string;
  heroCta: string;
  whyEyebrow: string;
  whyTitle: string;
  reasons: Item[];
  usesEyebrow: string;
  uses: Item[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

/**
 * Skeleton shared by the technology pages; each one brings its own demo,
 * so the pages share a family look without being copies of each other.
 * Texts come from the page's entry in the content admin. Rhythm: hero
 * with the demo, the reasons on Prairie, the uses in large type, the
 * closing Bocage band. Styles: app/(site)/services/premium-services.css
 * (imported by each technology page).
 */
// `number` (the technology's place in the index) is kept for the call
// sites; the page's own sections are numbered from the hero, 01.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function TechPage({ number, demo, t }: { number: string; demo: ReactNode; t: TechTexts }) {
  const { kind, description, reasons, uses } = t;
  return (
    <main className="kp kps">
      <ServiceHero
        eyebrow={kind}
        number="01"
        // French typography: no line may start with « : » (no-break space before it).
        title={rich(t.title.replace(/ ([:;?!])/g, "\u00a0$1"))}
        description={description}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={null}
        back={{ label: "Toutes les technologies", href: "/technologies" }}
        visual={demo}
      />

      <Band tone="prairie" labelledBy="raisons-title">
        <SectionHead n="02" label={t.whyEyebrow} id="raisons-title" title={rich(t.whyTitle)} />
        <NumberedList items={reasons} />
      </Band>

      <Band labelledBy="usages-title">
        <SectionLabel n="03" className="mb-[clamp(48px,6vw,96px)]">
          <span id="usages-title">{t.usesEyebrow}</span>
        </SectionLabel>
        <ul className="kps-list" data-scroll data-reveal="stagger">
          {uses.map((u) => (
            <li key={u.title} className="kp-grid items-baseline">
              <h2 className="kp-h2 col-span-12 lg:col-span-7">{u.title}</h2>
              <p className="kp-body col-span-12 lg:col-span-5">{u.description}</p>
            </li>
          ))}
        </ul>
      </Band>

      <PageCta t={t} />
    </main>
  );
}
