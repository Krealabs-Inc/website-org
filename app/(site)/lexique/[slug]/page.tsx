import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ServiceCta } from "@/components/services/service-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { DefinedTermSchema } from "@/components/seo/defined-term-schema";
import { getGlossary } from "@/lib/content/glossary";
import "../../legal/_components/inner.css";

const BASE_URL = "https://krealabs.fr";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(await getGlossary()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const glossary = await getGlossary();
  const entry = glossary[slug];
  if (!entry) return {};

  return {
    title: `${entry.term} : définition`,
    description: entry.shortDef,
    alternates: { canonical: `${BASE_URL}/lexique/${slug}` },
    openGraph: {
      title: `${entry.term} : définition`,
      description: entry.shortDef,
      url: `${BASE_URL}/lexique/${slug}`,
      type: "article",
    },
  };
}

export default async function LexiquePage({ params }: PageProps) {
  const { slug } = await params;
  const glossary = await getGlossary();
  const entry = glossary[slug];
  if (!entry) notFound();

  const pageUrl = `${BASE_URL}/lexique/${slug}`;
  const related = entry.relatedTerms
    .map((s) => glossary[s])
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <main className="kp">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: BASE_URL },
          { name: "Lexique", url: `${BASE_URL}/lexique` },
          { name: entry.term, url: pageUrl },
        ]}
      />
      <DefinedTermSchema entry={entry} pageUrl={pageUrl} />

      {/* A dictionary entry */}
      <article>
        <header className="ki-hero !pb-[clamp(48px,5vw,88px)]">
          <div className="kp-wrap">
            <Link href="/lexique" className="ki-back">
              <ArrowLeft className="size-4" aria-hidden />
              Lexique
            </Link>
            <div className="kp-grid mt-10 gap-y-10">
              <div className="col-span-12 lg:col-span-10 kp-rise">
                <p className="kp-label">
                  <span>{entry.category}</span>
                </p>
                <h1 className="kp-h1 ki-title mt-8 [overflow-wrap:anywhere]">{entry.term}</h1>
                {entry.synonyms && entry.synonyms.length > 0 && (
                  <p className="kp-caption kp-muted mt-6">Aussi appelé : {entry.synonyms.join(", ")}</p>
                )}
                <p className="kp-h3 mt-10 max-w-[40ch] !font-semibold">{entry.shortDef}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="kp-wrap pb-[clamp(96px,10vw,176px)]">
          <ol className="ki-list">
            <li className="lg:!grid-cols-[3.5rem_minmax(0,3fr)_minmax(0,8fr)] lg:!gap-8">
              <span className="kp-label">01</span>
              <h2 className="kp-h3">Définition</h2>
              <div
                data-speakable
                className="kp-body col-start-2 max-w-[68ch] whitespace-pre-line lg:col-start-auto"
                dangerouslySetInnerHTML={{
                  __html: entry.definition.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold">$1</strong>'),
                }}
              />
            </li>
            <li className="lg:!grid-cols-[3.5rem_minmax(0,3fr)_minmax(0,8fr)] lg:!gap-8">
              <span className="kp-label">02</span>
              <h2 className="kp-h3">Pourquoi c’est important</h2>
              <p className="kp-body col-start-2 max-w-[68ch] lg:col-start-auto">{entry.whyItMatters}</p>
            </li>
            <li className="lg:!grid-cols-[3.5rem_minmax(0,3fr)_minmax(0,8fr)] lg:!gap-8">
              <span className="kp-label">03</span>
              <h2 className="kp-h3">Chez Krealabs</h2>
              <div className="col-start-2 max-w-[68ch] lg:col-start-auto">
                <p className="kp-body">{entry.ourApproach}</p>
                {entry.relatedLinks && entry.relatedLinks.length > 0 && (
                  <p className="mt-4 flex flex-wrap gap-x-8">
                    {entry.relatedLinks.map((l) => (
                      <Link key={l.url} href={l.url} className="kp-link kp-body">
                        {l.label}
                        <ArrowRight className="size-5" aria-hidden />
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </li>
          </ol>

          {related.length > 0 && (
            <div className="kp-grid mt-[clamp(72px,8vw,136px)] gap-y-6">
              <p className="kp-label col-span-12 lg:col-span-3 lg:pt-[0.6em]">
                <span>Voir aussi</span>
              </p>
              <ul className="col-span-12 flex flex-wrap gap-x-10 gap-y-2 lg:col-span-9">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/lexique/${r.slug}`} className="kp-link ki-row-name ki-row-name--sm">
                      {r.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <ServiceCta
        title="Discuter de votre projet ?"
        description="Si ce terme fait écho à un projet ou une question concrète, on peut en discuter. Premier échange offert."
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}
