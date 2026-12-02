import Image from "next/image";

import { Fill, SectionLabel, isTodo } from "./fill";

export type KpQuote = { quote: string; name: string; role: string; photo: string; logo: string };

/** Témoignages (just before the contact): two large typographic quotes, on Prairie. */
export function KpQuotes({ title, quotes, n = "06" }: { title: string; quotes: KpQuote[]; n?: string }) {
  // Never show placeholder or made-up quotes: no real quote, no section.
  const real = quotes.filter((q) => q.quote && !isTodo(q.quote) && q.name && !isTodo(q.name));
  if (real.length === 0) return null;
  quotes = real;
  return (
    <section className="kp-prairie kp-section" aria-labelledby="kp-quotes-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(56px,6vw,104px)] items-end gap-y-6" data-scroll data-reveal="up">
          <SectionLabel n={n} className="col-span-12 lg:col-span-3">Témoignages</SectionLabel>
          <h2 id="kp-quotes-title" className="kp-h2 col-span-12 lg:col-span-9">
            {title}
          </h2>
        </div>
        <ul className="kp-grid gap-y-20" data-scroll data-reveal="stagger">
          {quotes.map((q, i) => (
            <li key={i} className={`col-span-12 lg:col-span-6 ${i % 2 ? "lg:mt-40" : ""}`}>
              <figure>
                <blockquote className="kp-quote">
                  <span aria-hidden>« </span>
                  <Fill text={q.quote} />
                  <span aria-hidden> »</span>
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-5">
                  {q.photo && !isTodo(q.photo) ? (
                    <Image src={q.photo} alt={q.name} width={64} height={64} className="size-16 object-cover grayscale" />
                  ) : (
                    <span className="kp-quote-photo" aria-hidden>
                      Photo
                      <br />à fournir
                    </span>
                  )}
                  <span>
                    <span className="block text-[18px] font-bold">
                      <Fill text={q.name} />
                    </span>
                    <span className="kp-caption mt-1 block">
                      <Fill text={q.role} />
                    </span>
                  </span>
                  {q.logo && !isTodo(q.logo) ? (
                    <Image src={q.logo} alt="" width={96} height={40} className="ml-auto h-8 w-auto grayscale" />
                  ) : (
                    <span className="kp-todo kp-caption ml-auto">Logo</span>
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
