import * as React from "react";

import { FAQSchema } from "@/components/seo/faq-schema";
import { SectionLabel } from "@/components/home/premium/fill";
import { cn } from "@/lib/utils";

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

interface ServiceFAQProps {
  title?: React.ReactNode;
  eyebrow?: string;
  items: ServiceFAQItem[];
  /** Section number shown before the label (« 07 — Questions fréquentes »). */
  number?: string;
  /** Background: Ivoire (default) or a full-width Prairie band. */
  tone?: "ivoire" | "prairie";
}

/**
 * FAQ section of the service pages:
 *  - Visual: native <details>/<summary> (no JS), in the home page's
 *    editorial language: label and title on the left, questions on the right.
 *  - SEO: FAQPage JSON-LD injected from the same items, so the markup and
 *    the visible text can never disagree.
 * Styled with utilities only: also used outside the services pages.
 */
export function ServiceFAQ({ title, eyebrow = "Questions fréquentes", items, number, tone = "ivoire" }: ServiceFAQProps) {
  const prairie = tone === "prairie";
  return (
    <>
      <FAQSchema items={items} />
      <section className={cn("kp-section", prairie && "kp-prairie")} aria-labelledby="faq-title">
        <div className="kp-wrap kp-grid gap-y-12">
          <div className="col-span-12 lg:col-span-4" data-scroll data-reveal="up">
            {number ? (
              <SectionLabel n={number}>{eyebrow}</SectionLabel>
            ) : (
              <p className="kp-label">{eyebrow}</p>
            )}
            <h2 id="faq-title" className="kp-h2 mt-8 [&_em]:font-[inherit]">
              {title ?? "Questions fréquentes"}
            </h2>
          </div>
          <div className="col-span-12 border-t border-[var(--kl-encre)] lg:col-span-8">
            {items.map((item) => (
              <details key={item.question} className="group border-b border-[var(--kl-encre)]">
                <summary
                  className={cn(
                    "flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-[clamp(20px,2vw,28px)] [&::-webkit-details-marker]:hidden",
                    "focus-visible:outline-3 focus-visible:outline-offset-4",
                    prairie ? "focus-visible:outline-[var(--kl-bocage)]" : "focus-visible:outline-[var(--kl-citron)]",
                  )}
                >
                  <span className="kp-h3">{item.question}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-[32px] leading-none transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="kp-body max-w-[68ch] whitespace-pre-line pb-8">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
