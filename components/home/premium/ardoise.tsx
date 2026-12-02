import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeviceStage } from "./device-stage";
import { SectionLabel } from "./fill";

/** Our own product, built in-house and soon on sale: Ardoise. On Prairie. */
export function KpArdoise({
  n,
  label,
  title,
  text,
  points,
  cta,
  url,
}: {
  n: string;
  label: string;
  title: string;
  text: string;
  points: { text: string }[];
  cta: string;
  url: string;
}) {
  return (
    <section className="kp-prairie kp-section" aria-labelledby="kp-ardoise-title">
      <div className="kp-wrap kp-grid items-center gap-y-14">
        <div className="col-span-12 lg:col-span-5" data-scroll data-reveal="stagger">
          <SectionLabel n={n}>{label}</SectionLabel>
          <h2 id="kp-ardoise-title" className="kp-h2 mt-8">
            {title}
          </h2>
          <p className="kp-body mt-6">{text}</p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p.text} className="kp-body flex gap-4">
                {/* Bullet: the brand square, not a generic icon. */}
                <span aria-hidden className="mt-[0.55em] size-2.5 shrink-0 bg-[var(--kl-bocage)]" />
                {p.text}
              </li>
            ))}
          </ul>
          <Button size="lg" className="mt-10" asChild>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {cta}
              <ArrowUpRight aria-hidden />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </Button>
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="kp-case group col-span-12 block lg:col-span-7" aria-label={`${cta} (nouvel onglet)`}>
          <DeviceStage slug="ardoise" name="Ardoise" className="kp-plain !bg-[var(--kl-ivoire)]" sizes="(min-width: 1024px) 55vw, 90vw" />
        </a>
      </div>
    </section>
  );
}
