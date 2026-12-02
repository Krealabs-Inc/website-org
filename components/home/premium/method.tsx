"use client";

import { useCallback, useRef, useState } from "react";

import { SectionLabel } from "./fill";
import { useScrollProgress } from "./use-scroll-progress";

/**
 * 05 — Méthode: four steps on one horizontal track. Nothing is pinned: the
 * line fills and the counter advances as the section crosses the screen.
 */
export function KpMethod({ title, steps }: { title: string; steps: { title: string; description: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const onProgress = useCallback(
    (p: number) => {
      if (fill.current) fill.current.style.transform = `scaleX(${p.toFixed(3)})`;
      setStep(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    },
    [steps.length],
  );
  useScrollProgress(ref, onProgress, { start: 0.75, end: 0.6 });

  return (
    <section ref={ref} id="methode" className="kp-section" aria-labelledby="kp-method-title">
      <div className="kp-wrap">
        <div className="kp-grid items-end gap-y-8" data-scroll data-reveal="up">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel n="05">Méthode</SectionLabel>
            <h2 id="kp-method-title" className="kp-h2 mt-8">
              {title}
            </h2>
          </div>
          <p className="kp-counter col-span-12 lg:col-span-4 lg:text-right" aria-hidden>
            {String(step + 1).padStart(2, "0")}
            <span className="kp-muted">/{String(steps.length).padStart(2, "0")}</span>
          </p>
        </div>

        <div className="mt-[clamp(56px,6vw,104px)]">
          <div className="kp-method-track hidden md:block" aria-hidden>
            <div ref={fill} className="kp-method-fill" />
          </div>
          <ol className="grid gap-10 md:grid-cols-4 md:gap-[clamp(16px,2vw,32px)]">
            {steps.map((s, i) => (
              <li key={s.title} className="kp-method-step border-t border-[var(--kl-encre)] md:border-t-0" data-active={i <= step}>
                <p className="kp-label">{String(i + 1).padStart(2, "0")}</p>
                <p className="kp-h3 mt-5">{s.title}</p>
                <p className="kp-body mt-3">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
