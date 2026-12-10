import Image from "next/image";

import { SectionLabel, isTodo } from "./fill";

export type KpQuote = { quote: string; name: string; role: string; photo: string; logo: string };

/** Témoignages (just before the contact): quotes side by side (two or three columns), on Prairie. */
export function KpQuotes({ title, quotes, n = "06" }: { title: string; quotes: KpQuote[]; n?: string }) {
  // Never show placeholder or made-up quotes: no real quote, no section.
  const real = quotes.filter((q) => q.quote && !isTodo(q.quote) && q.name && !isTodo(q.name));
  if (real.length === 0) return null;
  return (
    <section className="kp-prairie kp-section" aria-labelledby="kp-quotes-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(56px,6vw,104px)] items-end gap-y-6" data-scroll data-reveal="up">
          <SectionLabel n={n} className="col-span-12 lg:col-span-3">Témoignages</SectionLabel>
          <h2 id="kp-quotes-title" className="kp-h2 col-span-12 lg:col-span-9">
            {title}
          </h2>
        </div>
        <ul className="kp-grid gap-y-16" data-scroll data-reveal="stagger">
          {real.map((q, i) => (
            <li key={i} className={`col-span-12 md:col-span-6 ${real.length >= 3 ? "lg:col-span-4" : ""}`}>
              <figure className="flex h-full flex-col border-t border-[var(--kl-encre)] pt-8">
                {/* Non-breaking spaces: the French quotation marks never end up alone on a line. */}
                <blockquote className="kp-quote">«&nbsp;{q.quote.trim()}&nbsp;»</blockquote>
                <figcaption className="mt-auto flex items-center gap-5 pt-10">
                  {q.photo && !isTodo(q.photo) && (
                    <Image src={q.photo} alt="" width={64} height={64} className="size-16 shrink-0 object-cover grayscale" />
                  )}
                  <span className="min-w-0">
                    <span className="block text-[18px] font-bold">{q.name}</span>
                    <span className="kp-caption mt-1 block">{q.role}</span>
                  </span>
                  {q.logo && !isTodo(q.logo) && (
                    <Image src={q.logo} alt="" width={96} height={40} className="ml-auto h-8 w-auto max-w-[96px] shrink-0 object-contain grayscale" />
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
