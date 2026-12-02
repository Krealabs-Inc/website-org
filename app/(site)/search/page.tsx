import type { Metadata } from "next";
import Link from "next/link";
import { Search as SearchIcon, ArrowRight, ArrowUpRight } from "lucide-react";
import Fuse from "fuse.js";

import { Button } from "@/components/ui/button";
import { InnerHero } from "../legal/_components/inner";
import { getSearchIndex, type SearchItem } from "@/lib/search-index";

// SSR-only : route SEO pour SearchAction schema (sitelinks search box).
// Pas d'ISR - chaque visite filtre l'index en mémoire.
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Recherche",
  description:
    "Rechercher dans le site Krealabs : articles, services, lexique, comparateurs, pages locales.",
  alternates: { canonical: "https://krealabs.fr/search" },
  // Les pages de résultats ne doivent pas peupler l'index Google
  robots: { index: false, follow: true },
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = (q || "").trim();

  const results = query ? runSearch(await getSearchIndex(), query) : [];
  const grouped = groupByCategory(results);

  return (
    <main className="kp min-h-screen">
      <InnerHero
        label="Recherche"
        size="md"
        className="!pb-[clamp(48px,5vw,80px)]"
        title={query ? <>Résultats pour « {query} »</> : <>Cherchez quelque chose.</>}
        intro={
          query
            ? results.length === 0
              ? "Aucun résultat. Essayez un autre terme ou parcourez les sections ci-dessous."
              : `${results.length} résultat${results.length > 1 ? "s" : ""} trouvé${results.length > 1 ? "s" : ""}.`
            : undefined
        }
      >
        {/* Form (GET pour rester crawlable) */}
        <form action="/search" method="get" className="mt-12 max-w-[960px]" role="search">
          <label className="ki-field-label mb-3" htmlFor="search-input">
            Rechercher
          </label>
          <div className="ki-search">
            <span className="relative block flex-1">
              <SearchIcon className="pointer-events-none absolute left-5 top-1/2 size-6 -translate-y-1/2 text-[var(--kl-bocage)]" aria-hidden />
              <input
                id="search-input"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Wordpress, Next.js, Rouen, SEO..."
                className="ki-input w-full !h-16 !pl-14 !text-[clamp(18px,1.6vw,22px)]"
              />
            </span>
            <Button type="submit" size="lg" className="!h-16">
              Chercher
              <ArrowRight aria-hidden />
            </Button>
          </div>
        </form>
      </InnerHero>

      <div className="kp-wrap pb-[clamp(96px,10vw,176px)]">
        {/* Results */}
        {query && grouped.length > 0 && (
          <div className="space-y-[clamp(64px,7vw,112px)]">
            {grouped.map(([category, items], gi) => (
              <section key={category} className="kp-grid gap-y-6" aria-labelledby={`search-g-${gi}`}>
                <div className="col-span-12 lg:col-span-3">
                  <h2 id={`search-g-${gi}`} className="kp-h3">
                    {category}
                  </h2>
                  <p className="kp-caption kp-muted mt-2">
                    {items.length} résultat{items.length > 1 ? "s" : ""}
                  </p>
                </div>
                <ul className="ki-rows col-span-12 lg:col-span-9">
                  {items.map((item, i) => (
                    <li key={item.url}>
                      <Link href={item.url} className="ki-row !py-6">
                        <span className="kp-label self-start pt-[0.5em]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0">
                          <span className="ki-row-name ki-row-name--sm block !text-[clamp(22px,2vw,30px)]">{item.title}</span>
                          <span className="kp-body mt-2 line-clamp-2 block max-w-[68ch]">{item.excerpt}</span>
                        </span>
                        <ArrowUpRight className="size-6" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {/* Fallback / suggestions when no query */}
        {!query && (
          <section className="kp-grid gap-y-6" aria-labelledby="search-browse">
            <div className="col-span-12 lg:col-span-3">
              <p id="search-browse" className="kp-body">
                Vous pouvez aussi parcourir directement les sections du site :
              </p>
            </div>
            <ul className="ki-rows col-span-12 lg:col-span-9">
              {SUGGESTIONS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="ki-row !grid-cols-[6.5rem_minmax(0,1fr)_auto] !py-6">
                    <span className="kp-label">{s.badge}</span>
                    <span className="ki-row-name ki-row-name--sm">{s.label}</span>
                    <ArrowUpRight className="size-6" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}

const SUGGESTIONS = [
  { href: "/services", label: "Tous les services", badge: "Service" },
  { href: "/blog", label: "Articles du blog", badge: "Article" },
  { href: "/comparateur", label: "Comparateurs techniques", badge: "Compare" },
  { href: "/lexique", label: "Lexique du web", badge: "Lexique" },
  { href: "/agence-web-rouen", label: "Agence web à Rouen", badge: "Ville" },
  { href: "/clients", label: "Travaux clients", badge: "Page" },
];

function runSearch(index: SearchItem[], query: string): SearchItem[] {
  const fuse = new Fuse(index, {
    keys: [
      { name: "title", weight: 3 },
      { name: "keywords", weight: 2 },
      { name: "excerpt", weight: 1 },
    ],
    threshold: 0.35,
    minMatchCharLength: 2,
    ignoreLocation: true,
  });
  return fuse.search(query, { limit: 30 }).map((r) => r.item);
}

function groupByCategory(items: SearchItem[]): [string, SearchItem[]][] {
  const map = new Map<string, SearchItem[]>();
  for (const item of items) {
    const arr = map.get(item.category) || [];
    arr.push(item);
    map.set(item.category, arr);
  }
  return Array.from(map.entries());
}
