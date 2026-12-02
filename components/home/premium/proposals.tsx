import { ArrowUpRight } from "lucide-react";

import { DeviceStage } from "./device-stage";

export type KpProposal = { slug: string; name: string; sector: string; text: string; url: string };

/**
 * End of « 01 — Réalisations »: commercial proposals, live mockups made for
 * companies before they hired us. Labelled as such, never as delivered work.
 */
export function KpProposals({ title, text, proposals }: { title: string; text: string; proposals: KpProposal[] }) {
  if (proposals.length === 0) return null;
  return (
    <section className="pb-[var(--kl-section)]" aria-labelledby="kp-proposals-title">
      <div className="kp-wrap">
        <div className="kp-grid items-end gap-y-6 border-t border-[var(--kl-encre)] pt-[clamp(56px,6vw,96px)]" data-scroll data-reveal="up">
          <p className="kp-label col-span-12 lg:col-span-3">Propositions commerciales</p>
          <div className="col-span-12 lg:col-span-9">
            <h2 id="kp-proposals-title" className="kp-h2 !text-[clamp(32px,3.6vw,56px)]">
              {title}
            </h2>
            <p className="kp-body mt-5 max-w-[60ch]">{text}</p>
          </div>
        </div>

        <ul className="kp-grid mt-[clamp(48px,5vw,80px)] gap-y-16">
          {proposals.map((p) => (
            <li key={p.slug} className="col-span-12 md:col-span-6">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="kp-case group block">
                <DeviceStage slug={p.slug} name={p.name} className="kp-plain !aspect-[16/11]" />
                <p className="kp-label kp-muted mt-6">
                  {p.sector} · maquette non contractuelle
                </p>
                <h3 className="kp-h3 mt-3">{p.name}</h3>
                <p className="kp-body mt-3 max-w-[52ch]">{p.text}</p>
                <span className="kp-link mt-3">
                  Voir la maquette
                  <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only"> (nouvel onglet)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
