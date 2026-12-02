import { Fill } from "./fill";

/** 02 — Chiffres: three very large figures on a full-width Bocage band. */
export function KpFigures({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <section className="kp-bocage kl-expressif kp-section" aria-label="Krealabs en chiffres">
      <div className="kp-wrap">
        <p className="kp-label mb-[clamp(48px,6vw,96px)]">
          <span>02</span>
          <span aria-hidden>—</span>
          <span>En chiffres</span>
        </p>
        <ul className="kp-grid gap-y-14" data-scroll data-reveal="stagger">
          {figures.map((f) => (
            <li key={f.label} className="kp-figure col-span-12 md:col-span-4">
              <p className="kp-figure-value">
                <Fill text={f.value} />
              </p>
              <p className="kp-body mt-4">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
