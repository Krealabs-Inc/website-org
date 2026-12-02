"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { SectionLabel } from "./fill";
import { setActiveService } from "./three/bus";

export type KpService = { eyebrow: string; title: string; description: string; href: string };

/*
 * One composition of the three brand pieces per service (kept in step with
 * SERVICE_SPOTS in three/home-three.tsx, which draws them in 3D) (square, disc,
 * quarter disc): the visual that the hovered line reveals. Positions in %
 * of the frame; no stock pictures, no generic icons.
 */
const PIECES: { l: number; t: number; s: number; kind: "square" | "disc" | "quarter"; color: string }[][] = [
  [{ l: 14, t: 18, s: 30, kind: "square", color: "var(--kl-ivoire)" }, { l: 52, t: 14, s: 30, kind: "disc", color: "var(--kl-citron)" }, { l: 30, t: 58, s: 24, kind: "quarter", color: "var(--kl-rose)" }],
  [{ l: 56, t: 14, s: 28, kind: "square", color: "var(--kl-ivoire)" }, { l: 14, t: 20, s: 26, kind: "disc", color: "var(--kl-citron)" }, { l: 40, t: 56, s: 26, kind: "quarter", color: "var(--kl-rose)" }],
  [{ l: 16, t: 52, s: 22, kind: "square", color: "var(--kl-ivoire)" }, { l: 40, t: 14, s: 34, kind: "disc", color: "var(--kl-citron)" }, { l: 64, t: 60, s: 22, kind: "quarter", color: "var(--kl-rose)" }],
  [{ l: 62, t: 18, s: 24, kind: "square", color: "var(--kl-ivoire)" }, { l: 18, t: 60, s: 24, kind: "disc", color: "var(--kl-citron)" }, { l: 26, t: 14, s: 32, kind: "quarter", color: "var(--kl-rose)" }],
  [{ l: 22, t: 16, s: 28, kind: "square", color: "var(--kl-ivoire)" }, { l: 54, t: 16, s: 28, kind: "disc", color: "var(--kl-citron)" }, { l: 22, t: 57, s: 26, kind: "quarter", color: "var(--kl-rose)" }],
];


function radius(kind: string) {
  return kind === "disc" ? "50%" : kind === "quarter" ? "100% 0 0 0" : "0";
}

/** 03 — Services: an editorial numbered list; the active line reveals a visual and its description. */
export function KpServices({ title, services, stack }: { title: string; services: KpService[]; stack: string }) {
  const [active, setActiveState] = useState(0);
  const setActive = (i: number) => {
    setActiveState(i);
    setActiveService(i);
  };
  const current = services[active] ?? services[0];
  const layout = PIECES[active % PIECES.length];

  return (
    <section id="services" className="kp-section" aria-labelledby="kp-services-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(48px,6vw,96px)] items-end gap-y-6" data-scroll data-reveal="up">
          <SectionLabel n="03" className="col-span-12 lg:col-span-3">Services</SectionLabel>
          <h2 id="kp-services-title" className="kp-h2 col-span-12 lg:col-span-9">
            {title}
          </h2>
        </div>

        <div className="kp-grid gap-y-12">
          <ul className="kp-services col-span-12 lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="kp-service"
                  data-active={i === active}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="kp-label self-start pt-[0.6em] lg:pt-[1.1em]">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="kp-service-name block">{s.eyebrow}</span>
                    {/* Phones and tablets have no hover: the description is always shown. */}
                    <span className="kp-body mt-3 block max-w-[46ch] lg:hidden">{s.title}</span>
                  </span>
                  <ArrowUpRight className="size-7 lg:size-9" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <aside className="col-span-4 hidden lg:block" aria-live="polite">
            <div className="kp-service-aside">
              <div className="kp-service-visual" data-three="services" aria-hidden>
                {layout.map((p, i) => (
                  <span
                    key={i}
                    className="kp-2d"
                    style={{
                      left: `${p.l}%`,
                      top: `${p.t}%`,
                      width: `${p.s}%`,
                      aspectRatio: "1",
                      background: p.color,
                      borderRadius: radius(p.kind),
                    }}
                  />
                ))}
              </div>
              <p className="kp-h3 mt-8">{current.title}</p>
              <p className="kp-body mt-4">{current.description}</p>
            </div>
          </aside>
        </div>

        <p className="kp-stack mt-[clamp(48px,6vw,96px)] flex flex-col gap-2 md:flex-row md:gap-8">
          <span className="kp-label shrink-0 pt-1">Stack</span>
          <span className="kp-body">{stack}</span>
        </p>
      </div>
    </section>
  );
}
