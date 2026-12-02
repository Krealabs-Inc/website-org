"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

import { cn } from "@/lib/utils";

// Fictional results for a fictional search. No real business named.
const OTHERS = [
  { site: "Annuaire local", title: "Fleuristes à Rouen : adresses et avis" },
  { site: "Plateforme de livraison", title: "Livraison de fleurs à Rouen" },
  { site: "Comparateur", title: "Les 10 meilleurs fleuristes de Rouen" },
  { site: "Un concurrent", title: "Fleuriste rive droite, bouquets et deuil" },
  { site: "Forum", title: "Quel fleuriste à Rouen pour un mariage ?" },
];
const YOU = { site: "Votre site", title: "Fleuriste à Rouen, livraison le jour même" };
const LAST = OTHERS.length; // your starting position (0-based)

const STAGES = [
  { label: "Technique", text: "Pages rapides, bien balisées : Google peut enfin vous lire." },
  { label: "Local", text: "Fiche Google Business, adresse cohérente partout : Google sait où vous êtes." },
  { label: "Contenus", text: "Vos pages répondent aux questions de vos clients : Google vous recommande." },
];

/**
 * Performance & SEO signature: a fictional Google results page where your
 * site climbs from the bottom to first place as you scroll, one lever at a
 * time, while the results page crosses the screen (nothing pinned).
 * Reduced motion shows the final ranking.
 */
export function SerpClimb({ n = "02" }: { n?: string }) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [rank, setRank] = useState(LAST);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.4"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    // Hold at the bottom, climb one place at a time, hold at the top.
    const climb = Math.min(1, Math.max(0, (p - 0.12) / 0.7));
    setRank(LAST - Math.round(climb * LAST));
  });
  const shown = reduced ? 0 : rank;
  const stage = shown >= 4 ? 0 : shown >= 2 ? 1 : 2;
  const done = shown === 0;

  const rows = [...OTHERS];
  rows.splice(shown, 0, YOU);

  return (
    <section className="kp-section kp-prairie" aria-labelledby="serp-title">
      <div className="kp-wrap">
          <div className="kp-grid items-center gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="kp-label">
                <span>{n}</span>
                <span aria-hidden>—</span>
                <span>Ce qui change pour vous</span>
              </p>
              <h2 id="serp-title" className="kp-h2 mt-8">
                Du bas de la page à la première place.
              </h2>
              <ol className="mt-10 hidden space-y-5 lg:block">
                {STAGES.map((s, i) => (
                  <li key={s.label} className={cn("border-t border-[var(--kl-encre)] pt-4", i === stage ? "text-[var(--kl-encre)]" : "text-[#434B45]")}>
                    <span className="kp-label">0{i + 1} · {s.label}</span>
                    <p className="kp-body mt-2 !text-[17px]">{s.text}</p>
                  </li>
                ))}
              </ol>
              <p className="kp-body mt-6 lg:hidden">
                <span className="font-semibold">{STAGES[stage].label} · </span>
                {STAGES[stage].text}
              </p>
            </div>
            <div className="col-span-12 lg:col-span-7">
              <div ref={ref} className="serp">
                <div className="serp-search">
                  <span className="serp-g">G</span>
                  <span>fleuriste rouen</span>
                </div>
                <ol className="serp-list" aria-label="Résultats de recherche fictifs">
                  {rows.map((r) => {
                    const you = r === YOU;
                    return (
                      // layout: rows slide to their new place when the order changes.
                      <motion.li
                        key={r.site}
                        layout={!reduced}
                        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                        className={cn("serp-row", you && "is-you", you && done && "is-first")}
                      >
                        <span className="serp-site">{r.site}</span>
                        <span className="serp-title">{r.title}</span>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
              <p className="kp-caption mt-3">
                Exemple fictif · votre position : <span className="font-semibold">n°{shown + 1}</span>
              </p>
            </div>
          </div>
      </div>
    </section>
  );
}
