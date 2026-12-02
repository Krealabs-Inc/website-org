"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NumberedFaq } from "@/app/(site)/legal/_components/inner";

interface Group {
  title: string;
  items: { question: string; answer: string }[];
}

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Wraps the matched words in <mark>. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return <>{text}</>;
  const folded = fold(text);
  const marks: [number, number][] = [];
  for (const w of words) {
    let i = folded.indexOf(w);
    while (i !== -1) {
      marks.push([i, i + w.length]);
      i = folded.indexOf(w, i + w.length);
    }
  }
  if (marks.length === 0) return <>{text}</>;
  marks.sort((a, b) => a[0] - b[0]);
  const out: React.ReactNode[] = [];
  let at = 0;
  marks.forEach(([s, e], k) => {
    if (s < at) return;
    out.push(text.slice(at, s), <mark key={k}>{text.slice(s, e)}</mark>);
    at = e;
  });
  out.push(text.slice(at));
  return <>{out}</>;
}

/**
 * FAQ signature: the search comes first. Typing filters the questions
 * live (accents ignored) and opens the matching answers; nothing found
 * leads straight to asking us.
 */
export function FaqSearch({ groups }: { groups: Group[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const words = useMemo(() => fold(q).split(/\s+/).filter((w) => w.length > 2), [q]);

  const results = groups
    .filter((g) => !group || g.title === group)
    .map((g) => ({
      ...g,
      items: g.items.filter((it) => words.every((w) => fold(`${it.question} ${it.answer}`).includes(w))),
    }))
    .filter((g) => g.items.length > 0);
  const count = results.reduce((n, g) => n + g.items.length, 0);
  const searching = words.length > 0;

  return (
    <div>
      <div className="kp-wrap">
        <label className="ki-faq-search">
          <span className="ki-field-label">Rechercher dans les questions</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-5 top-1/2 size-6 -translate-y-1/2 text-[var(--kl-bocage)]" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Posez votre question : délais, prix, WordPress…"
              autoComplete="off"
              className="ki-input w-full !h-16 !pl-14 !text-[clamp(18px,1.6vw,22px)]"
            />
          </span>
        </label>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {[null, ...groups.map((g) => g.title)].map((t) => (
            <button key={t ?? "all"} type="button" aria-pressed={group === t} onClick={() => setGroup(t)} className={cn("ki-choice ki-choice--sm", group === t && "is-selected")}>
              {t ?? "Tout"}
            </button>
          ))}
          <p className="kp-label ml-auto" aria-live="polite">
            {count} réponse{count > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {count === 0 ? (
        <div className="kp-wrap mt-[clamp(56px,6vw,96px)]">
          <div className="ki-rule pt-8">
            <p className="kp-h3">Pas encore de réponse à cette question.</p>
            <p className="kp-body mt-4">Posez-la nous directement : nous vous répondons sous 24h ouvrées.</p>
            <Link href="/contact?type=contact" className="kp-link kp-body mt-4">
              Poser ma question
              <ArrowRight className="size-5" aria-hidden />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-[clamp(72px,8vw,136px)] space-y-[clamp(72px,8vw,136px)]">
          {results.map((g) => {
            const n = groups.findIndex((x) => x.title === g.title) + 2;
            return (
              <section key={g.title} className="kp-wrap kp-grid gap-y-8" aria-labelledby={`faq-g-${n}`}>
                <div className="col-span-12 lg:col-span-3">
                  <div className="lg:sticky lg:top-28">
                    <p className="kp-label">
                      <span>{String(n).padStart(2, "0")}</span>
                    </p>
                    <h2 id={`faq-g-${n}`} className="kp-h3 mt-4">
                      {g.title}
                    </h2>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-9">
                  <NumberedFaq
                    open={searching}
                    items={g.items.map((it) => ({
                      key: it.question,
                      question: <Highlight text={it.question} words={words} />,
                      answer: <Highlight text={it.answer} words={words} />,
                    }))}
                  />
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
