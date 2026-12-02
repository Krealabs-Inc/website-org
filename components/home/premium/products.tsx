import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeviceStage } from "./device-stage";
import { SectionLabel } from "./fill";

export type KpProposal = {
  slug: string;
  name: string;
  sector: string;
  text: string;
  url: string;
};

type Product = {
  label: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  external: boolean;
  slug: string;
  name: string;
};

/**
 * 03 — Nos produits, on one full-width Bocage band: what we build for
 * ourselves (KreaStudio, Ardoise) side by side, then the commercial
 * proposals, labelled as non-contractual mockups, never as delivered work.
 */
export function KpProducts({
  title,
  text,
  studio,
  ardoise,
  proposalsTitle,
  proposalsText,
  proposals,
}: {
  title: string;
  text: string;
  studio: Omit<Product, "external" | "slug" | "name">;
  ardoise: Omit<Product, "external" | "slug" | "name">;
  proposalsTitle: string;
  proposalsText: string;
  proposals: KpProposal[];
}) {
  const products: Product[] = [
    { ...studio, external: false, slug: "kreastudio", name: "KreaStudio" },
    { ...ardoise, external: true, slug: "ardoise", name: "Ardoise" },
  ];

  return (
    <section id="produits" className="kp-bocage kl-expressif kp-section" aria-labelledby="kp-products-title">
      <div className="kp-wrap">
        <div className="kp-grid items-end gap-y-6" data-scroll data-reveal="up">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel n="03">Nos produits</SectionLabel>
            <h2 id="kp-products-title" className="kp-h2 mt-8">
              {title}
            </h2>
          </div>
          <p className="kp-body col-span-12 lg:col-span-4 lg:col-start-9">{text}</p>
        </div>

        <ul className="kp-grid mt-[clamp(56px,6vw,104px)] gap-y-16">
          {products.map((p) => (
            <li key={p.slug} className="col-span-12 flex flex-col md:col-span-6">
              <DeviceStage slug={p.slug} name={p.name} className="kp-plain !aspect-[16/11] !bg-[var(--kl-ivoire)]" />
              <p className="kp-label mt-8">{p.label}</p>
              <h3 className="kp-h3 mt-3">{p.title}</h3>
              <p className="kp-body mt-3 max-w-[52ch]">{p.text}</p>
              <div className="mt-auto pt-8">
                {p.external ? (
                  <Button size="lg" variant="outline" asChild>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.cta}
                      <ArrowUpRight aria-hidden />
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  </Button>
                ) : (
                  <Button size="lg" asChild>
                    <Link href={p.href}>
                      {p.cta}
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>

        {proposals.length > 0 && (
          <div className="kp-grid mt-[clamp(80px,8vw,144px)] gap-y-10 border-t border-[rgba(247,246,242,0.3)] pt-10">
            <div className="col-span-12 lg:col-span-4">
              <p className="kp-label">Propositions commerciales</p>
              <p className="kp-h3 mt-4">{proposalsTitle}</p>
              <p className="kp-body mt-4">{proposalsText}</p>
            </div>
            <ul className="col-span-12 grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {proposals.map((p) => (
                <li key={p.slug}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="kp-case group block">
                    <DeviceStage slug={p.slug} name={p.name} className="kp-plain !aspect-[16/11] !bg-[var(--kl-ivoire)]" sizes="(min-width: 1024px) 28vw, 90vw" />
                    <p className="kp-label mt-5">{p.sector} · maquette non contractuelle</p>
                    <span className="kp-link mt-2 text-[20px] font-bold">
                      {p.name}
                      <ArrowUpRight className="size-4" aria-hidden />
                      <span className="sr-only"> (nouvel onglet)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
