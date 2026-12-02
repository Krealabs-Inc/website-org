import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PostList } from "@/components/blog/post-list";
import { ServiceCta } from "@/components/services/service-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { getPublishedPosts, getIndexableTagSlugs, getOriginalTagFromSlug, slugifyTag } from "@/lib/content/posts";

// ISR : revalide toutes les heures → tags se mettent à jour avec les
// nouveaux articles à leur date de publication.
export const revalidate = 3600;

const BASE_URL = "https://krealabs.fr";



interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getIndexableTagSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getOriginalTagFromSlug(slug);
  if (!tag) return {};

  const posts = (await getPublishedPosts()).filter((p) =>
    p.tags.some((t) => slugifyTag(t) === slug),
  );

  const isThin = posts.length < 3;

  return {
    title: `${tag} - Articles Krealabs (${posts.length})`,
    description: `${posts.length} article${posts.length > 1 ? "s" : ""} sur "${tag}" écrits par l'équipe Krealabs, agence digitale à Rouen.`,
    alternates: { canonical: `${BASE_URL}/blog/tag/${slug}` },
    robots: isThin ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${tag} - Articles Krealabs`,
      description: `${posts.length} article${posts.length > 1 ? "s" : ""} sur "${tag}" écrits par l'équipe Krealabs, agence digitale à Rouen.`,
      url: `${BASE_URL}/blog/tag/${slug}`,
      type: "website",
    },
  };
}

export default async function BlogTagPage({ params }: PageProps) {
  const { slug } = await params;
  const tag = await getOriginalTagFromSlug(slug);
  if (!tag) notFound();

  const posts = (await getPublishedPosts()).filter((p) =>
    p.tags.some((t) => slugifyTag(t) === slug),
  );
  if (posts.length === 0) notFound();

  return (
    <main className="kp kpb">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: BASE_URL },
          { name: "Blog", url: `${BASE_URL}/blog` },
          {
            name: `Tag : ${tag}`,
            url: `${BASE_URL}/blog/tag/${slug}`,
          },
        ]}
      />

      <section className="kpb-hero">
        <div className="kp-wrap">
          <div className="mb-6">
            <Link href="/blog" className="kp-link kp-caption">
              <ArrowLeft className="size-4" aria-hidden />
              Tous les articles
            </Link>
          </div>
          <div className="kp-rise">
            <p className="kp-label">Tag · {tag}</p>
            <h1 className="kpb-title mt-8 max-w-[18ch]">
              {posts.length} article{posts.length > 1 ? "s" : ""} « {tag} ».
            </h1>
            <p className="kp-body mt-8 max-w-[62ch]">
              Articles écrits par l&apos;équipe Krealabs couvrant{" "}
              <strong>{tag}</strong>.
              Retours d&apos;expérience, méthodes, points de vue d&apos;une agence
              digitale à Rouen.
            </p>
          </div>
        </div>
      </section>

      <section className="kp-section !pt-[clamp(56px,6vw,112px)]">
        <div className="kp-wrap">
          <PostList posts={posts} />
        </div>
      </section>

      <ServiceCta
        title="On parle de votre projet ?"
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}
