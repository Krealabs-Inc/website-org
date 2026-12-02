import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ServiceCta } from "@/components/services/service-cta";
import { PostList } from "@/components/blog/post-list";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { ShareButton } from "@/components/blog/share-button";
import { MarkdownText } from "@/components/blog/markdown-text";
import { ArticleReader } from "@/components/blog/article-reader";
import { frenchDateToISO, isPostPublished } from "@/lib/blog-data";
import { getIndexableTagSlugs, getPost, getPublishedPosts, slugifyTag } from "@/lib/content/posts";
import { getTeam } from "@/lib/content/team";

const SITE_URL = "https://krealabs.fr";

/** Préfixe une URL relative par SITE_URL - les schémas et OG exigent l'absolu. */
function absolutize(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

// ISR : régénère toutes les heures pour que les articles à publication
// différée deviennent visibles à leur date prévue, même sans visiteur.
export const revalidate = 3600;

// ============================================================
// STATIC PARAMS - un fichier par article publié au build
// ============================================================

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((post) => ({ slug: post.slug }));
}

// ============================================================
// METADATA - OpenGraph, Twitter, canonical par article
// ============================================================

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  const isoDate = frenchDateToISO(post.date);
  const isoModified = post.updatedAt
    ? frenchDateToISO(post.updatedAt)
    : isoDate;
  const absoluteImage = post.image ? absolutize(post.image) : undefined;
  const image = absoluteImage
    ? [
        {
          url: absoluteImage,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ]
    : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author.name, url: `${SITE_URL}/equipe` }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
      siteName: "Krealabs",
      locale: "fr_FR",
      publishedTime: isoDate,
      modifiedTime: isoModified,
      authors: [post.author.name],
      tags: post.tags,
      section: post.category,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      creator: "@krealabs_",
      site: "@krealabs_",
      images: absoluteImage ? [absoluteImage] : undefined,
    },
  };
}

// ============================================================
// PAGE
// ============================================================

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  // 404 si l'article n'existe pas OU s'il n'est pas encore publié
  if (!post || !isPostPublished(post)) notFound();
  const indexableTags = new Set(await getIndexableTagSlugs());

  const publishedPosts = (await getPublishedPosts());
  const author = (await getTeam()).find((m) => m.name === post.author.name);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const isoDate = frenchDateToISO(post.date);
  const isoModifiedDate = post.updatedAt
    ? frenchDateToISO(post.updatedAt)
    : isoDate;
  const wasUpdated = post.updatedAt && isoModifiedDate !== isoDate;
  const wordCount =
    post.content.introduction.split(/\s+/).length +
    post.content.sections.reduce(
      (sum, s) => sum + s.content.split(/\s+/).length + (s.code?.split(/\s+/).length ?? 0),
      0,
    ) +
    post.content.conclusion.split(/\s+/).length;

  const relatedPosts = publishedPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  // Si pas assez de related par catégorie, compléter avec d'autres
  const fillRelated =
    relatedPosts.length < 3
      ? publishedPosts.filter((p) => p.slug !== post.slug && !relatedPosts.includes(p)).slice(0, 3 - relatedPosts.length)
      : [];
  const allRelated = [...relatedPosts, ...fillRelated];

  // ===== Schema.org Article =====
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.image ? [absolutize(post.image)] : undefined,
    datePublished: isoDate,
    dateModified: isoModifiedDate,
    author: {
      "@type": "Person",
      name: post.author.name,
      url: author ? `${SITE_URL}/equipe/${author.slug}` : `${SITE_URL}/equipe`,
    },
    // Référence à l'org émise sur / et /notre-histoire. Pas de duplication.
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    wordCount,
    inLanguage: "fr-FR",
  };

  return (
    <main className="kp kpb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url },
        ]}
      />
      {/* ========== TITLE ========== */}
      <header className="kpb-hero pb-[clamp(48px,5vw,80px)]">
        <div className="kp-wrap">
          <div className="mb-6">
            <Link href="/blog" className="kp-link kp-caption">
              <ArrowLeft className="size-4" aria-hidden />
              Retour au blog
            </Link>
          </div>
          <div className="kp-rise">
            <p className="kp-label flex-wrap">
              <Link href={`/blog/category/${post.category.toLowerCase()}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {post.category}
              </Link>
              {post.featured && (
                <>
                  <span aria-hidden>·</span>
                  <span>À la une</span>
                </>
              )}
            </p>
            <h1 className="kpb-title mt-4 max-w-[22ch]">{post.title}</h1>
            <p className="kp-body mt-8 max-w-[62ch] !text-[clamp(19px,1.45vw,23px)]">{post.excerpt}</p>
          </div>

          {/* Editorial meta line, author and sharing */}
          <div className="mt-[clamp(40px,4vw,64px)] flex flex-wrap items-center justify-between gap-6 border-t border-[var(--kl-encre)] pt-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/equipe" className="group flex min-h-11 items-center gap-3">
                <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-[var(--kl-prairie)]">
                  <Image src={post.author.avatar} alt={post.author.name} fill sizes="44px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-semibold group-hover:underline">{post.author.name}</span>
                  <span className="kp-caption block">{post.author.role}</span>
                </span>
              </Link>
              <p className="kpb-meta kp-caption">
                <time dateTime={isoDate}>{post.date}</time>
                {wasUpdated && (
                  <time dateTime={isoModifiedDate} title="Date de dernière mise à jour">
                    Mis à jour le {post.updatedAt}
                  </time>
                )}
                <span>{post.readTime}</span>
                <span>{wordCount.toLocaleString("fr-FR")} mots</span>
              </p>
            </div>
            <ShareButton url={url} title={post.title} description={post.excerpt} />
          </div>
        </div>
      </header>

      {post.image && (
        <div className="kp-wrap">
          <div className="kpb-cover">
            <Image src={post.image} alt="" fill priority sizes="(min-width: 1720px) 1530px, 92vw" className="object-cover" />
          </div>
        </div>
      )}

      {/* ========== ARTICLE CONTENT ========== */}
      <article className="kp-section !pt-[clamp(64px,7vw,128px)]">
        <div className="kp-wrap">
          <div className="read-layout">
            <aside className="read-aside">
              <ArticleReader sections={post.content.sections.map((s) => s.title)} />
            </aside>
            <div className="read-body kpb-prose min-w-0">
              {/* Introduction */}
              <p className="kpb-intro mb-[clamp(56px,5vw,80px)]">
                <MarkdownText>{post.content.introduction}</MarkdownText>
              </p>

              {/* Sections */}
              {post.content.sections.map((section, index) => (
                <section key={index} id={`s-${index + 1}`} className="scroll-mt-28">
                  <p aria-hidden className="kp-label mb-4">{String(index + 1).padStart(2, "0")}</p>
                  <h2>{section.title}</h2>
                  <p>
                    <MarkdownText>{section.content}</MarkdownText>
                  </p>
                  {section.code && (
                    <pre tabIndex={0}>
                      <code>{section.code}</code>
                    </pre>
                  )}
                </section>
              ))}

              {/* Conclusion */}
              <div className="kp-prairie mt-[clamp(64px,6vw,96px)] p-[clamp(28px,3vw,48px)]">
                <p className="kp-label mb-5">En résumé</p>
                <p>
                  <MarkdownText>{post.content.conclusion}</MarkdownText>
                </p>
              </div>

              {/* Tags */}
              <div className="mt-12 flex flex-col gap-2 border-t border-[var(--kl-encre)] pt-6 md:flex-row md:items-baseline md:gap-8">
                <p className="kp-label shrink-0">Mots-clés</p>
                <ul className="kpb-tags">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      {indexableTags.has(slugifyTag(tag)) ? (
                        <Link href={`/blog/tag/${slugifyTag(tag)}`}>{tag}</Link>
                      ) : (
                        <span>{tag}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Author */}
              <Link href="/equipe" className="group mt-16 flex items-start gap-5 border-y border-[var(--kl-encre)] py-8">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-[var(--kl-prairie)]">
                  <Image src={post.author.avatar} alt={post.author.name} fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="kp-label block">Écrit par</span>
                  <span className="kp-h3 mt-3 block">{post.author.name}</span>
                  <span className="kp-caption mt-1 block">{post.author.role}</span>
                  <span className="kp-link kp-caption mt-2">
                    Découvrir l’équipe
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </span>
              </Link>

              {/* About this article: method and dates */}
              <div className="mt-12">
                <p className="kp-label">À propos de cet article</p>
                <dl className="mt-6 grid gap-x-8 border-t border-[var(--kl-encre)] md:grid-cols-2">
                  <div className="border-b border-[var(--kl-encre)] py-5">
                    <dt className="kp-label">Rédigé par</dt>
                    <dd className="kp-caption mt-2">
                      <span className="block font-semibold">{post.author.name}</span>
                      {post.author.role}
                    </dd>
                  </div>
                  <div className="border-b border-[var(--kl-encre)] py-5">
                    <dt className="kp-label">Méthodologie</dt>
                    <dd className="kp-caption mt-2">
                      Rédigé à partir de notre travail d&apos;agence et de la
                      documentation officielle des outils cités. Pas d&apos;IA
                      générative pour le fond éditorial.
                    </dd>
                  </div>
                  <div className="border-b border-[var(--kl-encre)] py-5 md:col-span-2">
                    <dt className="sr-only">Dates</dt>
                    <dd className="kpb-meta kp-caption">
                      <span>
                        Publié le <time dateTime={isoDate}>{post.date}</time>
                      </span>
                      {wasUpdated && (
                        <span>
                          Dernière revue le <time dateTime={isoModifiedDate}>{post.updatedAt}</time>
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* ========== RELATED POSTS ========== */}
      {allRelated.length > 0 && (
        <section className="kp-prairie kp-section" aria-labelledby="kpb-related-title">
          <div className="kp-wrap">
            <div className="kp-grid mb-[clamp(40px,5vw,80px)] items-end gap-y-6">
              <p className="kp-label col-span-12 lg:col-span-3 lg:self-start lg:pt-4">Articles similaires</p>
              <h2 id="kpb-related-title" className="kp-h2 col-span-12 lg:col-span-9">
                À lire aussi.
              </h2>
            </div>
            <PostList posts={allRelated} />
          </div>
        </section>
      )}

      {/* ========== CTA ========== */}
      <ServiceCta
        eyebrow="Parlons projet"
        title="Un sujet à creuser ensemble ?"
        description="Cet article vous parle et vous avez un projet en cours, ou qui se dessine ? Écrivez-nous : le premier échange est offert."
        primaryLabel="Parler de mon projet"
        secondaryLabel="Voir nos services"
      />
    </main>
  );
}
