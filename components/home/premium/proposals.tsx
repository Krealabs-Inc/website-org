import { ArrowUpRight } from "lucide-react";

import { DeviceStage } from "./device-stage";

export type KpProposal = {
  slug: string;
  name: string;
  sector: string;
  text: string;
  url: string;
};

/**
 * End of « 01 — Réalisations »: commercial proposals, live mockups made for
 * companies before they hired us. Labelled as such, never as delivered work.
 */
export function KpProposals({
  title,
  text,
  proposals,
}: {
  title: string;
  text: string;
  proposals: KpProposal[];
}) {
  if (proposals.length === 0) return null;
  return (
    <section
      className="kp-prairie kp-section"
      aria-labelledby="kp-proposals-title"
    >
      <div className="kp-wrap">
        {/* Its own chapter, on a full-width Prairie band: the label sits on top of the title. */}
        <div className="kp-grid items-end gap-y-6" data-scroll data-reveal="up">
          <div className="col-span-12 lg:col-span-7">
            <p className="kp-label">Propositions commerciales</p>
            <h2 id="kp-proposals-title" className="kp-h2 mt-8">
              {title}
            </h2>
          </div>
          <p className="kp-body col-span-12 lg:col-span-4 lg:col-start-9">
            {text}
          </p>
        </div>

        <ul className="kp-grid mt-[clamp(56px,6vw,104px)] gap-y-16">
          {proposals.map((p) => (
            <li key={p.slug} className="col-span-12 md:col-span-6">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="kp-case group block"
              >
                <DeviceStage
                  slug={p.slug}
                  name={p.name}
                  className="kp-plain !aspect-[16/11] !bg-[var(--kl-ivoire)]"
                />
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
