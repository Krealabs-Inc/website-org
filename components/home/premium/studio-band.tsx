import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionLabel } from "./fill";

/** 04 — KreaStudio: the free mockup, on a full-width Bocage band. */
export function KpStudio({ title, text, cta, steps }: { title: string; text: string; cta: string; steps: { title: string; description: string }[] }) {
  return (
    <section className="kp-bocage kl-expressif kp-section" aria-labelledby="kp-studio-title">
      <div className="kp-wrap">
        <div className="kp-grid gap-y-10">
          <div className="col-span-12 lg:col-span-6" data-scroll data-reveal="up">
            <SectionLabel n="04">KreaStudio · maquette gratuite</SectionLabel>
            <h2 id="kp-studio-title" className="kp-h2 mt-8">
              {title}
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="kp-body">{text}</p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/studio">
                {cta}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>

        <ol className="kp-grid mt-[clamp(64px,7vw,120px)] gap-y-10" data-scroll data-reveal="stagger">
          {steps.map((s, i) => (
            <li key={s.title} className="col-span-12 border-t border-[rgba(247,246,242,0.3)] pt-6 md:col-span-4">
              <p className="kp-label">{String(i + 1).padStart(2, "0")}</p>
              <p className="kp-h3 mt-6">{s.title}</p>
              <p className="kp-body mt-3">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
