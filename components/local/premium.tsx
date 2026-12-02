import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BrandPiece, type PieceKind } from "@/components/ui/brand-piece";
import { SectionLabel } from "@/components/home/premium/fill";

/*
 * Building blocks of the local pages (towns, Rouen sectors, Normandy) in the
 * home page's language. Styles: app/(site)/agence-web-rouen/premium-local.css,
 * imported by each page, on top of the global kp-* classes.
 */

export { SectionLabel };

/** Inner-page hero: label, big title, one sentence, two buttons; one flat brand piece on the right. */
export function LocalHero({
  label,
  title,
  text,
  primary,
  secondary,
  back,
  piece,
  after,
}: {
  label: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  back?: { label: string; href: string };
  piece: PieceKind;
  after?: ReactNode;
}) {
  return (
    <section className="kpl-hero" aria-labelledby="kpl-hero-title">
      <div className="kp-wrap kp-grid items-center gap-y-12">
        <div className="kp-rise col-span-12 lg:col-span-8">
          {back ? (
            <div className="mb-6">
              <Link href={back.href} className="kp-link kp-caption">
                <ArrowLeft className="size-4" aria-hidden />
                {back.label}
              </Link>
            </div>
          ) : null}
          <p className="kp-label mb-6 block lg:mb-10">{label}</p>
          <h1 id="kpl-hero-title" className="kp-h1">
            {title}
          </h1>
          {text ? <p className="kp-body mt-6 max-w-[60ch] lg:mt-10">{text}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <Button size="lg" asChild>
              <Link href={primary.href}>
                {primary.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            {secondary ? (
              <Button size="lg" variant="outline" asChild>
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
        <div className="col-span-12 hidden lg:col-span-4 lg:block">
          <BrandPiece kind={piece} />
        </div>
      </div>
      {after}
    </section>
  );
}

/** Section heading: numbered label on the left, large title on the right (home pattern). */
export function LocalHeading({ n, label, title, id, children }: { n: string; label: ReactNode; title: ReactNode; id: string; children?: ReactNode }) {
  return (
    <div className="kp-grid mb-[clamp(48px,6vw,96px)] items-end gap-y-6" data-scroll data-reveal="up">
      <SectionLabel n={n} className="col-span-12 lg:col-span-3 lg:self-start lg:pt-4">
        {label}
      </SectionLabel>
      <div className="col-span-12 lg:col-span-9">
        <h2 id={id} className="kp-h2">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

/** Editorial link rows: number, large name, text, arrow. */
export function LocalRows({ items }: { items: { title: ReactNode; description: ReactNode; href: string }[] }) {
  return (
    <ul className="kpl-rows" data-scroll data-reveal="stagger">
      {items.map((s, i) => (
        <li key={s.href}>
          <Link href={s.href} className="kpl-row">
            <span className="kp-label pt-[0.5em]">{String(i + 1).padStart(2, "0")}</span>
            <span className="kpl-row-title">{s.title}</span>
            <span className="kp-body col-start-2 lg:col-start-auto">{s.description}</span>
            <ArrowUpRight className="col-start-3 row-start-1 size-6 lg:col-start-auto lg:row-start-auto lg:size-8" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Numbered editorial list (no links): number, title, text, a rule under each. */
export function LocalList({ items, as = "ol" }: { items: { title: ReactNode; description: ReactNode }[]; as?: "ol" | "dl" }) {
  if (as === "dl") {
    return (
      <dl className="kpl-rule border-t" data-scroll data-reveal="stagger">
        {items.map((it, i) => (
          <div key={i} className="kpl-rule grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b py-[clamp(24px,2.6vw,40px)] lg:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-8">
            <span aria-hidden className="kp-label pt-[0.45em]">{String(i + 1).padStart(2, "0")}</span>
            <dt className="kp-h3">{it.title}</dt>
            <dd className="kp-body col-start-2 mt-3 lg:col-start-auto lg:mt-0">{it.description}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <ol className="kpl-rule border-t" data-scroll data-reveal="stagger">
      {items.map((it, i) => (
        <li key={i} className="kpl-rule grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b py-[clamp(24px,2.6vw,40px)] lg:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-8">
          <span aria-hidden className="kp-label pt-[0.45em]">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="kp-h3">{it.title}</h3>
          <p className="kp-body col-start-2 mt-3 lg:col-start-auto lg:mt-0">{it.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Index of links in columns (sectors, towns). */
export function LocalIndex({ items, label }: { items: { href: string; name: ReactNode; meta?: ReactNode }[]; label?: string }) {
  return (
    <ul className="kpl-index kpl-rule border-t" aria-label={label} data-scroll data-reveal="stagger">
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href}>
            <span>
              <span className="kpl-index-name block">{it.name}</span>
              {it.meta ? <span className="kp-caption mt-1 block tabular-nums">{it.meta}</span> : null}
            </span>
            <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** FAQ as native details (no JS). The FAQPage schema stays with each page. */
export function LocalFaq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="kpl-faq" data-scroll data-reveal="stagger">
      {items.map((f) => (
        <details key={f.question}>
          <summary>
            <span className="kpl-faq-q">{f.question}</span>
            <span aria-hidden className="kpl-faq-plus" />
          </summary>
          <p className="kp-body">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
