import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PostList } from "@/components/blog/post-list";
import { ServiceCta } from "@/components/services/service-cta";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { getPublishedPosts } from "@/lib/content/posts";

// ISR : revalide toutes les heures → les articles à publication différée
// apparaissent dans la liste catégorie dès leur date prévue.
export const revalidate = 3600;

const BASE_URL = "https://krealabs.fr";

const CATEGORY_META: Record<
  string,
  {
    slug: string;
    name: string;
    title: string;
    description: string;
    intro: string;
  }
> = {
  wordpress: {
    slug: "wordpress",
    name: "WordPress",
    title: "Articles WordPress - Blog Krealabs",
    description:
      "Articles sur WordPress : refonte, sécurité, WooCommerce, headless, SEO. Retours d'expérience d'une agence WordPress à Rouen.",
    intro:
      "Notre cluster d'articles WordPress : développement de thèmes sur mesure, refonte sans perdre le SEO, e-commerce WooCommerce, sécurité, performance et architecture headless. C'est notre spécialité agence.",
  },
  web: {
    slug: "web",
    name: "Web",
    title: "Articles développement web - Blog Krealabs",
    description:
      "Articles sur Next.js, React, TypeScript, Tailwind, Prisma. Retours d'expérience d'une agence digitale à Rouen sur le développement web moderne.",
    intro:
      "Articles techniques sur le développement web moderne : Next.js et son App Router, React Server Components, TypeScript strict, Tailwind 4, Prisma + PostgreSQL. Le stack que nous utilisons au quotidien.",
  },
  mobile: {
    slug: "mobile",
    name: "Mobile",
    title: "Articles applications mobiles - Blog Krealabs",
    description:
      "Articles sur React Native, Expo, notifications push, app store. Retours d'expérience d'une agence mobile à Rouen sur le développement cross-platform.",
    intro:
      "Articles sur le développement d'applications mobiles cross-platform : React Native, Expo Router, notifications push, publication sur App Store et Google Play, OTA updates avec EAS.",
  },
  seo: {
    slug: "seo",
    name: "SEO",
    title: "Articles SEO & performance - Blog Krealabs",
    description:
      "Articles SEO et Core Web Vitals : audit Lighthouse, schema.org, INP, SEO local Rouen et Normandie. Retours d'expérience d'une agence SEO.",
    intro:
      "Articles sur le SEO, les Core Web Vitals, l'audit Lighthouse, le schema.org et le SEO local. Notre objectif : faire ressortir nos clients sur les requêtes qui comptent - notamment en Normandie.",
  },
  outils: {
    slug: "outils",
    name: "Outils",
    title: "Articles outils & DevOps - Blog Krealabs",
    description:
      "Articles sur les outils du quotidien d'une agence : AI coding (Claude, Cursor), GitHub Actions, hébergement (Vercel, OVH, Scaleway).",
    intro:
      "Articles sur les outils que nous utilisons en agence : IA pour le code (Claude, Cursor), CI/CD avec GitHub Actions, choix d'hébergement (Vercel vs OVH vs Scaleway). Retours pratiques.",
  },
};

const CATEGORY_SLUGS = Object.keys(CATEGORY_META);

// Mapping slug URL → nom dans blog-data (case-sensitive)
const SLUG_TO_NAME: Record<string, string> = {
  wordpress: "WordPress",
  web: "Web",
  mobile: "Mobile",
  seo: "SEO",
  outils: "Outils",
};

const MIN_ARTICLES_PER_CATEGORY = 3;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORY_META[slug];
  if (!cat) return {};

  const categoryName = SLUG_TO_NAME[slug];
  const postCount = (await getPublishedPosts()).filter(
    (p) => p.category === categoryName,
  ).length;
  const isThin = postCount < MIN_ARTICLES_PER_CATEGORY;

  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: `${BASE_URL}/blog/category/${slug}` },
    robots: isThin ? { index: false, follow: true } : undefined,
    openGraph: {
      title: cat.title,
      description: cat.description,
      url: `${BASE_URL}/blog/category/${slug}`,
      type: "website",
    },
  };
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const meta = CATEGORY_META[slug];
  if (!meta) notFound();

  const categoryName = SLUG_TO_NAME[slug];
  const posts = (await getPublishedPosts()).filter((p) => p.category === categoryName);
  if (posts.length === 0) notFound();

  return (
    <main className="kp kpb">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: BASE_URL },
          { name: "Blog", url: `${BASE_URL}/blog` },
          {
            name: `Catégorie : ${meta.name}`,
            url: `${BASE_URL}/blog/category/${slug}`,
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
            <p className="kp-label">Catégorie · {meta.name}</p>
            <h1 className="kpb-title mt-8 max-w-[18ch]">
              {posts.length} article{posts.length > 1 ? "s" : ""} {meta.name}.
            </h1>
            <p className="kp-body mt-8 max-w-[62ch]">
              {meta.intro}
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
        title={`Vous avez un projet ${meta.name} ?`}
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}

export { CATEGORY_SLUGS };
