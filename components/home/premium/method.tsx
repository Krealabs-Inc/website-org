"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";

import { SectionLabel } from "./fill";

/**
 * 05 — Méthode: four steps on one horizontal track. Nothing is pinned: the
 * line fills and the counter advances as the section crosses the screen.
 */
export function KpMethod({ title, steps }: { title: string; steps: { title: string; description: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))));
  });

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
            <motion.div className="kp-method-fill" style={{ scaleX: fill }} />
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
