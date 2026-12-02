import type { ReactNode } from "react";

import { SectionLabel } from "@/components/home/premium/fill";
import "./inner.css";

/*
 * Premium kit of the inner pages (contact, studio, calculator, FAQ,
 * comparators, glossary, legal, search…): the home page's editorial
 * language (12 columns, numbered labels, large type, flat bands) for pages
 * that are not the home. No accented word: the only one is the home hero's.
 */

export { SectionLabel };

/** The `rich()` emphasis keeps the title's own weight (no accent on inner pages). */
export const EM_PLAIN = "[font-weight:inherit]";

/** Page opening: numbered label, large title, one sentence; optional aside on the right. */
export function InnerHero({
  n = "01",
  label,
  title,
  intro,
  children,
  aside,
  size = "lg",
  className = "",
}: {
  n?: string;
  label: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  /** `md` for long titles (legal, results). */
  size?: "lg" | "md";
  className?: string;
}) {
  return (
    <section className={`ki-hero ${className}`}>
      <div className="kp-wrap kp-grid gap-y-12">
        <div className={`col-span-12 ${aside ? "lg:col-span-7" : "lg:col-span-10"} kp-rise`}>
          <SectionLabel n={n}>{label}</SectionLabel>
          <h1 className={`kp-h1 ki-title mt-8 ${size === "md" ? "ki-title--md" : ""}`}>{title}</h1>
          {intro && <p className="kp-body mt-8 max-w-[56ch]">{intro}</p>}
          {children}
        </div>
        {aside && <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">{aside}</div>}
      </div>
    </section>
  );
}

/** Section heading on the 12 columns: label on the left, title on the right. */
export function SectionHead({
  n,
  label,
  title,
  id,
  text,
  className = "",
}: {
  n: string;
  label: ReactNode;
  title: ReactNode;
  id?: string;
  text?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`kp-grid items-end gap-y-6 ${className}`} data-scroll data-reveal="up">
      <SectionLabel n={n} className="col-span-12 lg:col-span-3 lg:self-start lg:pt-[0.9em]">
        {label}
      </SectionLabel>
      <div className="col-span-12 lg:col-span-9">
        <h2 id={id} className="kp-h2">
          {title}
        </h2>
        {text && <p className="kp-body mt-6 max-w-[62ch]">{text}</p>}
      </div>
    </div>
  );
}

/**
 * Editorial numbered accordion (native <details>, no JS). The FAQPage
 * JSON-LD stays with each page (FAQSchema), fed from the same items.
 */
export function NumberedFaq({
  items,
  start = 1,
  open = false,
}: {
  items: { question: ReactNode; answer: ReactNode; key: string }[];
  start?: number;
  /** Open every answer (e.g. while searching). */
  open?: boolean;
}) {
  return (
    <ol className="ki-faq">
        {items.map((it, i) => (
          <li key={it.key}>
            <details className="ki-faq-item" open={open || undefined}>
              <summary>
                <span className="kp-label ki-faq-n">{String(start + i).padStart(2, "0")}</span>
                <span className="ki-faq-q">{it.question}</span>
                <span className="ki-faq-plus" aria-hidden />
              </summary>
              <div className="ki-faq-a kp-body">{it.answer}</div>
            </details>
          </li>
        ))}
    </ol>
  );
}
