"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageCta } from "@/components/services/page-cta";
import type { PageValues } from "@/lib/page-texts/define";
import type { BLOG_PAGE } from "@/lib/page-texts/blog-page";
import type { BlogPost } from "@/lib/blog-data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Tous", "WordPress", "Web", "Mobile", "SEO", "Outils"];

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** "12 novembre 2026" → "2026-11-12" (posts carry French dates). */
function isoOf(date: string): string {
  const m = date.toLowerCase().match(/(\d{1,2})\s+([a-zàâéèêîôûç]+)\s+(\d{4})/);
  if (!m) return "";
  const month = MONTHS.indexOf(m[2] === "fevrier" ? "février" : m[2] === "aout" ? "août" : m[2]) + 1;
  return `${m[3]}-${String(month).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

const minutesOf = (readTime: string) => parseInt(readTime, 10) || 0;

const READ_TIMES = [
  { value: "all", label: "Toutes durées" },
  { value: "short", label: "Moins de 6 min", test: (m: number) => m < 6 },
  { value: "medium", label: "6 à 10 min", test: (m: number) => m >= 6 && m <= 10 },
  { value: "long", label: "Plus de 10 min", test: (m: number) => m > 10 },
] as const;

const normalize = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Blog index (client: section tabs). Articles come from the server page. */
export function BlogIndex({ published, t }: { published: BlogPost[]; t: PageValues<typeof BLOG_PAGE> }) {
  const [active, setActive] = useState("Tous");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all"); // "all" | "2026" | "2026-11"
  const [readTime, setReadTime] = useState<(typeof READ_TIMES)[number]["value"]>("all");
  const [order, setOrder] = useState<"desc" | "asc">("desc");

  const dated = useMemo(() => published.map((p) => ({ post: p, iso: isoOf(p.date) })), [published]);

  // Years and months that actually have articles, newest first.
  const periods = useMemo(() => {
    const byYear = new Map<string, Set<string>>();
    for (const { iso } of dated) {
      if (!iso) continue;
      const y = iso.slice(0, 4);
      if (!byYear.has(y)) byYear.set(y, new Set());
      byYear.get(y)!.add(iso.slice(0, 7));
    }
    return [...byYear.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([year, months]) => ({ year, months: [...months].sort().reverse() }));
  }, [dated]);

  const filtering = query.trim() !== "" || period !== "all" || readTime !== "all" || order !== "desc";

  const featured = useMemo(
    () => published.find((p) => p.featured),
    [published],
  );
  const list = useMemo(() => {
    const q = normalize(query.trim());
    const rt = READ_TIMES.find((r) => r.value === readTime);
    const rows = dated.filter(({ post, iso }) => {
      // The lead story leaves the list only while it is shown on its own.
      if (!filtering && active === "Tous" && post === featured) return false;
      if (active !== "Tous" && post.category !== active) return false;
      if (period !== "all" && !iso.startsWith(period)) return false;
      if (rt && "test" in rt && !rt.test(minutesOf(post.readTime))) return false;
      if (q && !normalize(`${post.title} ${post.excerpt} ${post.tags.join(" ")}`).includes(q)) return false;
      return true;
    });
    rows.sort((a, b) => (order === "desc" ? b.iso.localeCompare(a.iso) : a.iso.localeCompare(b.iso)));
    return rows.map((r) => r.post);
  }, [active, dated, featured, filtering, order, period, query, readTime]);

  const reset = () => {
    setActive("Tous");
    setQuery("");
    setPeriod("all");
    setReadTime("all");
    setOrder("desc");
  };

  return (
    <main className="bg-[var(--background)] text-[var(--foreground)]">
      {/* MASTHEAD: a journal, not a card grid */}
      <section className="pt-32 md:pt-40">
        <Container>
          <div className="journal-mast">
            <p className="text-caption">{t.mastLeft}</p>
            <h1 className="journal-title">{t.title}</h1>
            <p className="text-caption">{published.length} articles</p>
          </div>
          <p className="text-body-lg text-[var(--muted-foreground)] mx-auto mt-8 max-w-2xl text-center">{t.intro}</p>
          <nav className="journal-tabs" aria-label="Rubriques">
            {CATEGORIES.map((cat) => (
              <button key={cat} type="button" onClick={() => setActive(cat)} aria-pressed={active === cat} className={cn("journal-tab", active === cat && "is-active")}>
                {cat}
              </button>
            ))}
          </nav>

          {/* FILTERS: search, date, reading time, order */}
          <div className="journal-filters" role="search" aria-label="Filtrer les articles">
            <label className="journal-search">
              <Search className="size-4 shrink-0" aria-hidden />
              <span className="sr-only">Rechercher un article</span>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un article" />
            </label>
            <label className="journal-select">
              <span className="sr-only">Date de publication</span>
              <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                <option value="all">Toutes les dates</option>
                {periods.map(({ year, months }) => (
                  <optgroup key={year} label={year}>
                    <option value={year}>Toute l’année {year}</option>
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {MONTHS[Number(m.slice(5, 7)) - 1].replace(/^./, (c) => c.toUpperCase())} {year}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="journal-select">
              <span className="sr-only">Durée de lecture</span>
              <select value={readTime} onChange={(e) => setReadTime(e.target.value as typeof readTime)}>
                {READ_TIMES.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </label>
            <label className="journal-select">
              <span className="sr-only">Ordre</span>
              <select value={order} onChange={(e) => setOrder(e.target.value as "desc" | "asc")}>
                <option value="desc">Plus récents d’abord</option>
                <option value="asc">Plus anciens d’abord</option>
              </select>
            </label>
          </div>
        </Container>
      </section>

      {/* LEAD STORY */}
      {featured && active === "Tous" && !filtering && (
        <section>
          <Container>
            <Link href={`/blog/${featured.slug}`} className="journal-lead group">
              <div>
                <p className="text-caption">À la une · {featured.category}</p>
                <h2 className="journal-lead-title">{featured.title}</h2>
                <p className="text-body-lg text-[var(--muted-foreground)] mt-6">{featured.excerpt}</p>
                <p className="mt-8 inline-flex items-center gap-4 text-caption">
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                    Lire
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </p>
              </div>
              {featured.image && (
                <div className="journal-lead-image">
                  <Image src={featured.image} alt="" fill priority fetchPriority="high" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              )}
            </Link>
          </Container>
        </section>
      )}

      {/* INDEX: the table of contents */}
      <section className="section-y">
        <Container>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-caption" aria-live="polite">
              {active === "Tous" ? "Sommaire" : `Rubrique · ${active}`}
              {(filtering || active !== "Tous") && ` · ${list.length} article${list.length > 1 ? "s" : ""}`}
            </p>
            {(filtering || active !== "Tous") && (
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-caption hover:text-[var(--foreground)]">
                <X className="size-3.5" aria-hidden />
                Effacer les filtres
              </button>
            )}
          </div>
          {list.length === 0 ? (
            <p className="text-body text-[var(--muted-foreground)] py-20 text-center">
              {filtering ? "Aucun article ne correspond à ces filtres." : t.empty}
            </p>
          ) : (
            <ol className="journal-index">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="journal-row group">
                    <span className="journal-meta">{post.date}</span>
                    <span className="journal-cat">{post.category}</span>
                    <span>
                      <span className="journal-row-title">{post.title}</span>
                      <span className="journal-excerpt">{post.excerpt}</span>
                    </span>
                    <span className="journal-meta text-right">{post.readTime}</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>

      {/* Crawlable links to each section page (the tabs above only filter) */}
      <section className="pb-16">
        <Container>
          <nav aria-label="Pages des rubriques" className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-8">
            <span className="text-caption mr-2">Toutes les rubriques</span>
            {CATEGORIES.slice(1).map((cat) => (
              <Link key={cat} href={`/blog/category/${cat.toLowerCase()}`} className="contact-pill hover:text-[var(--foreground)]">
                {cat}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <PageCta t={t} />
    </main>
  );
}
