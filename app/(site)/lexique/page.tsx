import { Metadata } from "next";
import Link from "next/link";

import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { GLOSSARY_PAGE } from "@/lib/page-texts/glossary-page";
import { PageCta } from "@/components/services/page-cta";
import { getGlossary } from "@/lib/content/glossary";
import { EM_PLAIN, InnerHero } from "../legal/_components/inner";

export const metadata: Metadata = {
  title: "Lexique du web - Définitions techniques",
  description:
    "Lexique technique web : headless WordPress, Core Web Vitals, schema.org, SEO local, Next.js, TypeScript, Lighthouse, E-E-A-T... Définitions claires par une agence web à Rouen.",
  alternates: { canonical: "https://krealabs.fr/lexique" },
  openGraph: {
    title: "Lexique du web - Définitions techniques - Krealabs",
    description:
      "Lexique technique web : headless WordPress, Core Web Vitals, schema.org, SEO local, Next.js, TypeScript, Lighthouse, E-E-A-T... Définitions claires par une agence web à Rouen.",
    url: "https://krealabs.fr/lexique",
    type: "website",
  },
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const initial = (term: string) => term.normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();

export default async function LexiqueIndexPage() {
  const t = await getPageTexts(GLOSSARY_PAGE);
  const entries = Object.values(await getGlossary()).sort((a, b) => a.term.localeCompare(b.term, "fr"));
  const letters = new Map<string, typeof entries>();
  for (const e of entries) {
    const l = /[A-Z]/.test(initial(e.term)) ? initial(e.term) : "#";
    letters.set(l, [...(letters.get(l) ?? []), e]);
  }

  return (
    <main className="kp">
      <InnerHero label={t.eyebrow.replace("{n}", String(entries.length))} title={rich(t.title, EM_PLAIN)} intro={t.intro} />

      {/* DICTIONARY: the letters on a rail, the entries beside */}
      <section className="pb-[clamp(96px,10vw,176px)]" aria-label="Définitions">
        <div className="kp-wrap kp-grid gap-y-8">
          <nav className="col-span-12 lg:col-span-1" aria-label="Aller à la lettre">
            <div className="ki-dict-rail">
              {ALPHABET.map((l) =>
                letters.has(l) ? (
                  <a key={l} href={`#lettre-${l}`}>{l}</a>
                ) : (
                  <span key={l} aria-hidden>{l}</span>
                ),
              )}
            </div>
          </nav>
          <div className="col-span-12 lg:col-span-11">
            {[...letters.entries()].map(([letter, items]) => (
              <section key={letter} id={`lettre-${letter}`} className="ki-letter kp-grid scroll-mt-24 gap-y-6" aria-label={`Lettre ${letter}`}>
                <p className="ki-letter-initial col-span-12 md:col-span-2" aria-hidden>{letter}</p>
                <ul className="ki-entries col-span-12 md:col-span-10">
                  {items.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={`/lexique/${entry.slug}`} className="ki-entry">
                        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span className="ki-entry-term">{entry.term}</span>
                          <span className="kp-label kp-muted">{entry.category}</span>
                        </span>
                        <span className="ki-entry-def">{entry.shortDef}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
