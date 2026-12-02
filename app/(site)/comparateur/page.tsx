import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { COMPARATOR } from "@/lib/page-texts/comparator";
import { PageCta } from "@/components/services/page-cta";
import { COMPARATORS, COMPARATOR_SLUGS } from "@/lib/comparators";
import { EM_PLAIN, InnerHero } from "../legal/_components/inner";

export const metadata: Metadata = {
  title: "Comparateurs techniques - Choisir entre 2 stacks",
  description:
    "Comparateurs neutres : WordPress vs Webflow, WooCommerce vs Shopify, Next.js vs WordPress, React Native vs Flutter. Le bilan d'une agence web à Rouen.",
  alternates: { canonical: "https://krealabs.fr/comparateur" },
  openGraph: {
    title: "Comparateurs techniques - Choisir entre 2 stacks - Krealabs",
    description:
      "Comparateurs neutres : WordPress vs Webflow, WooCommerce vs Shopify, Next.js vs WordPress, React Native vs Flutter. Le bilan d'une agence web à Rouen.",
    url: "https://krealabs.fr/comparateur",
    type: "website",
  },
};

export default async function ComparatorIndexPage() {
  const t = await getPageTexts(COMPARATOR);
  return (
    <main className="kp">
      <InnerHero label={t.eyebrow} title={rich(t.title, EM_PLAIN)} intro={t.intro} />

      {/* MATCHUPS: each comparison as a large editorial row */}
      <section className="pb-[clamp(96px,10vw,176px)]" aria-label="Comparatifs">
        <div className="kp-wrap">
          <ul className="ki-rows">
            {COMPARATOR_SLUGS.map((slug, i) => {
              const comp = COMPARATORS[slug];
              return (
                <li key={slug}>
                  <Link href={`/comparateur/${slug}`} className="ki-row">
                    <span className="kp-label self-start pt-[0.7em]">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="ki-row-name block">
                        {comp.a.name} <span className="kp-muted font-semibold">vs</span> {comp.b.name}
                      </span>
                      <span className="kp-body mt-4 block max-w-[64ch]">{comp.description}</span>
                    </span>
                    <ArrowUpRight className="size-7 lg:size-9" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
