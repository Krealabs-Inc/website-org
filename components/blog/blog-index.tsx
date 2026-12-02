"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";

import { PostList } from "@/components/blog/post-list";
import { PageCta } from "@/components/services/page-cta";
import type { PageValues } from "@/lib/page-texts/define";
import type { BLOG_PAGE } from "@/lib/page-texts/blog-page";
import type { BlogPost } from "@/lib/blog-data";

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
    <main className="kp kpb">
      {/* MASTHEAD: a journal, not a card grid */}
      <section className="kpb-hero">
        <div className="kp-wrap">
          <div className="flex items-baseline justify-between gap-6 border-b border-[var(--kl-encre)] pb-4">
            <p className="kp-label">{t.mastLeft}</p>
            <p className="kp-label">{published.length} articles</p>
          </div>
          <div className="kp-grid mt-[clamp(32px,4vw,64px)] items-end gap-y-8">
            <h1 className="kpb-masthead kp-rise col-span-12 lg:col-span-7">{t.title}</h1>
            <p className="kp-body col-span-12 max-w-[56ch] lg:col-span-5">{t.intro}</p>
          </div>

          {/* SECTIONS (tabs) and FILTERS: search, date, reading time, order */}
          <div className="mt-[clamp(48px,6vw,96px)]">
            <p id="kpb-tabs-label" className="kp-label">Rubriques</p>
            <nav className="kpb-tabs mt-2" aria-labelledby="kpb-tabs-label">
              {CATEGORIES.map((cat) => (
                <button key={cat} type="button" onClick={() => setActive(cat)} aria-pressed={active === cat} className="kpb-tab">
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          <div className="kpb-filters mt-8" role="search" aria-label="Filtrer les articles">
            <label className="kpb-field">
              <span className="kp-label">Rechercher un article</span>
              <span className="kpb-control">
                <Search className="size-5 shrink-0" aria-hidden />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
              </span>
            </label>
            <label className="kpb-field">
              <span className="kp-label">Date de publication</span>
              <span className="kpb-control kpb-control--select">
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
              </span>
            </label>
            <label className="kpb-field">
              <span className="kp-label">Durée de lecture</span>
              <span className="kpb-control kpb-control--select">
                <select value={readTime} onChange={(e) => setReadTime(e.target.value as typeof readTime)}>
                  {READ_TIMES.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </span>
            </label>
            <label className="kpb-field">
              <span className="kp-label">Ordre</span>
              <span className="kpb-control kpb-control--select">
                <select value={order} onChange={(e) => setOrder(e.target.value as "desc" | "asc")}>
                  <option value="desc">Plus récents d’abord</option>
                  <option value="asc">Plus anciens d’abord</option>
                </select>
              </span>
            </label>
          </div>
        </div>
      </section>

      {/* LEAD STORY, in large format */}
      {featured && active === "Tous" && !filtering && (
        <section className="mt-[clamp(56px,7vw,112px)]">
          <div className="kp-wrap">
            <Link href={`/blog/${featured.slug}`} className="kpb-lead kp-grid items-center gap-y-8">
              {featured.image && (
                <div className="kpb-lead-media col-span-12 lg:col-span-7">
                  <Image src={featured.image} alt="" fill priority fetchPriority="high" sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </div>
              )}
              <div className={featured.image ? "col-span-12 lg:col-span-5" : "col-span-12 lg:col-span-9"}>
                <p className="kp-label">À la une · {featured.category}</p>
                <h2 className="kpb-lead-title mt-6">{featured.title}</h2>
                <p className="kp-body mt-6">{featured.excerpt}</p>
                <p className="kpb-meta kp-caption mt-8">
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    Lire
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </p>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* INDEX: the table of contents */}
      <section className="kp-section !pt-[clamp(72px,8vw,140px)]">
        <div className="kp-wrap">
          <div className="mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
            <p className="kp-label" aria-live="polite">
              {active === "Tous" ? "Sommaire" : `Rubrique · ${active}`}
              {(filtering || active !== "Tous") && ` · ${list.length} article${list.length > 1 ? "s" : ""}`}
            </p>
            {(filtering || active !== "Tous") && (
              <button type="button" onClick={reset} className="kp-link kp-caption">
                <X className="size-4" aria-hidden />
                Effacer les filtres
              </button>
            )}
          </div>
          {list.length === 0 ? (
            <p className="kp-body border-t border-[var(--kl-encre)] py-20">
              {filtering ? "Aucun article ne correspond à ces filtres." : t.empty}
            </p>
          ) : (
            <PostList posts={list} />
          )}

          {/* Crawlable links to each section page (the tabs above only filter) */}
          <nav aria-label="Pages des rubriques" className="mt-[clamp(72px,8vw,128px)] flex flex-col gap-4 md:flex-row md:items-baseline md:gap-12">
            <span className="kp-label shrink-0">Toutes les rubriques</span>
            <ul className="flex flex-wrap gap-x-8 gap-y-1">
              {CATEGORIES.slice(1).map((cat) => (
                <li key={cat}>
                  <Link href={`/blog/category/${cat.toLowerCase()}`} className="kp-link kp-body">
                    {cat}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
