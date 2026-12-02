"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeviceStage } from "./device-stage";
import { Fill, SectionLabel } from "./fill";
import { NearView } from "./near-view";
import { useScrollProgress } from "./use-scroll-progress";

export type KpCase = {
  slug: string;
  name: string;
  sector: string;
  format: string;
  domain?: string;
  url?: string;
  work: string;
  result: string;
  resultLabel: string;
};

/** The "Voir le projet" cursor: follows a fine pointer over a case image. */
function useCaseCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [on, setShown] = useState(false);
  const fine = useRef(false);
  // Touch screens fire pointerenter too: only show the cursor for a mouse.
  const setOn = (v: boolean) => setShown(v && fine.current);
  useEffect(() => {
    fine.current = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!fine.current) return;
    const move = (e: PointerEvent) => {
      const el = dot.current;
      if (el)
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return { dot, on, setOn };
}

function CaseStage({
  c,
  onHover,
}: {
  c: KpCase;
  onHover: (v: boolean) => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const media = useRef<HTMLDivElement>(null);
  // Parallax kept under 8 % of the frame (-3.5 % → 3.5 %). Reduced motion:
  // cancelled in CSS.
  const move = useCallback((p: number) => {
    if (media.current)
      media.current.style.transform = `translate3d(0, ${(p * 7 - 3.5).toFixed(2)}%, 0)`;
  }, []);
  useScrollProgress(ref, move);

  return (
    <Link
      ref={ref}
      href={`/clients#${c.slug}`}
      className="kp-case group"
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
      aria-label={`Voir le projet ${c.name}`}
    >
      <div className="kp-case-stage">
        <div ref={media} className="kp-case-media">
          <div className="kp-case-zoom">
            <div className="kp-case-desktop">
              <NearView className="size-full">
                <Image
                  src={`/projects/${c.slug}-desktop.webp`}
                  alt={`Page d’accueil du site ${c.name} sur ordinateur`}
                  width={2400}
                  height={1500}
                  sizes="(min-width: 1024px) 70vw, 90vw"
                />
              </NearView>
            </div>
            <div className="kp-case-mobile">
              <NearView className="size-full">
                <Image
                  src={`/projects/${c.slug}-mobile.webp`}
                  alt={`Le site ${c.name} sur téléphone`}
                  width={780}
                  height={1688}
                  sizes="(min-width: 1024px) 20vw, 24vw"
                />
              </NearView>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** 01 — Réalisations: three case studies in large format, right after the hero. */
export function KpCases({
  title,
  more,
  cases,
  others,
}: {
  title: string;
  more: string;
  cases: KpCase[];
  others: { slug: string; name: string; sector: string }[];
}) {
  const { dot, on, setOn } = useCaseCursor();

  return (
    <section
      id="realisations"
      className="kp-section !pt-[clamp(72px,8vw,140px)]"
      aria-labelledby="kp-work-title"
    >
      <div className="kp-wrap">
        <div
          className="kp-grid mb-[clamp(48px,6vw,96px)] items-end gap-y-6"
          data-scroll
          data-reveal="up"
        >
          <SectionLabel n="01" className="col-span-12 lg:col-span-3">
            Réalisations
          </SectionLabel>
          <h2 id="kp-work-title" className="kp-h2 col-span-12 lg:col-span-9">
            {title}
          </h2>
        </div>

        <ol className="space-y-[clamp(96px,11vw,200px)]">
          {cases.map((c, i) => (
            <li key={c.slug}>
              <CaseStage c={c} onHover={setOn} />
              <div
                className="kp-grid mt-8 gap-y-8 lg:mt-10"
                data-scroll
                data-reveal="stagger"
              >
                <div className="col-span-12 md:col-span-6 lg:col-span-4">
                  <p className="kp-label kp-muted">
                    {String(i + 1).padStart(2, "0")} · {c.sector}
                  </p>
                  <h3 className="kp-h2 mt-4 !text-[clamp(36px,3.6vw,60px)]">
                    {c.name}
                  </h3>
                  {c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kp-link kp-caption mt-2"
                    >
                      {c.domain}
                      <ArrowUpRight className="size-4" aria-hidden />
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  ) : null}
                </div>
                <dl className="kp-case-meta col-span-12 md:col-span-6 lg:col-span-4">
                  <dt className="kp-label kp-muted">
                    Ce qu’on a fait · {c.format}
                  </dt>
                  <dd className="kp-body">{c.work}</dd>
                </dl>
                <dl className="kp-case-meta col-span-12 lg:col-span-4">
                  <dt className="kp-label kp-muted">Résultat</dt>
                  <dd>
                    <p className="kp-case-result">
                      <Fill text={c.result} />
                    </p>
                    <p className="kp-body mt-3">
                      <Fill text={c.resultLabel} />
                    </p>
                    <Link href={`/clients#${c.slug}`} className="kp-link mt-4">
                      Voir le projet
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </dd>
                </dl>
              </div>
            </li>
          ))}
        </ol>

        {/* The other sites in line, smaller, same visual language: no rule, no text list. */}
        <div className="mt-[clamp(112px,12vw,200px)]">
          <p className="kp-label kp-muted">Également en ligne</p>
          <ul className="kp-grid mt-8 gap-y-14">
            {others.map((o) => (
              <li key={o.slug} className="col-span-12 md:col-span-6">
                <Link
                  href={`/clients#${o.slug}`}
                  className="kp-case group block"
                >
                  <DeviceStage
                    slug={o.slug}
                    name={o.name}
                    className="kp-plain !aspect-[16/11]"
                  />
                  <div className="mt-6 flex items-baseline justify-between gap-6">
                    <h3 className="kp-h3">{o.name}</h3>
                    <span className="kp-label kp-muted text-right">
                      {o.sector}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Button
            size="lg"
            variant="outline"
            className="mt-[clamp(56px,6vw,96px)]"
            asChild
          >
            <Link href="/clients">
              {more}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>

      <div
        ref={dot}
        aria-hidden
        className="kp-cursor"
        style={{ opacity: on ? 1 : 0, scale: on ? "1" : "0.4" }}
      >
        Voir le
        <br />
        projet
      </div>
    </section>
  );
}
