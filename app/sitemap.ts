import { MetadataRoute } from "next";
import { frenchDateToISO } from "@/lib/blog-data";
import { getPublishedPosts, getIndexableTagSlugs } from "@/lib/content/posts";
import { getCities, getSectors } from "@/lib/content/local";
import { getTeam } from "@/lib/content/team";
import { CATEGORY_SLUGS } from "@/app/(site)/blog/category/[slug]/page";
import { COMPARATOR_SLUGS } from "@/lib/comparators";
import { getGlossary } from "@/lib/content/glossary";

const baseUrl = "https://krealabs.fr";
// Last real change of the pages (the site-wide redesign). A lastmod that
// moves on every build tells Google nothing and gets ignored: update this
// date when the pages actually change. Blog posts carry their own date.
const now = new Date("2026-12-03");

/**
 * Échappe les `&` non-entités pour qu'une URL avec query string
 * (ex: Unsplash `?w=1200&q=80`) reste un XML valide dans <image:loc>.
 * Next.js n'échappe pas automatiquement le contenu de ce champ.
 */
function escapeXmlUrl(url: string): string {
  return url.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;");
}

/**
 * Préfixe une URL relative par le baseUrl pour que sitemap/JSON-LD/OG
 * exposent toujours des URLs absolues (requis par Google).
 */
function absolutize(path: string, baseUrl: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${baseUrl}/agence-web-normandie`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/agence-web-rouen`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/notre-histoire`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/equipe`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/expertise`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/clients`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/recrutement`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/changelog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/legal/mentions-legales`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/politique-confidentialite`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/cgv`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/wordpress`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/developpement-web`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/logiciel-sur-mesure`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/applications-mobile`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/design-uiux`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/performance-seo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const techPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/technologies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/technologies/nextjs`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/technologies/react`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/technologies/react-native`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${baseUrl}/technologies/typescript`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];

  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Articles de blog individuels - chargés depuis blog-data.ts
  // Inclut images pour Google Images (post.image + OG dynamique)
  const blogArticles: MetadataRoute.Sitemap = (await getPublishedPosts()).map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    // Date réelle de modif si renseignée, sinon date de publication.
    // Évite que tous les articles se présentent comme "modifiés aujourd'hui"
    // ce qui dilue le signal de fraîcheur côté Google.
    lastModified: new Date(frenchDateToISO(post.updatedAt || post.date)),
    changeFrequency: "monthly",
    priority: post.featured ? 0.75 : 0.65,
    images: [
      ...(post.image
        ? [escapeXmlUrl(absolutize(post.image, baseUrl))]
        : []),
      `${baseUrl}/blog/${post.slug}/opengraph-image`,
    ],
  }));

  // Pages locales par ville (Rouen, Le Havre, Caen, Évreux)
  const cityPages: MetadataRoute.Sitemap = Object.values(await getCities())
    .filter((c) => c.slug !== "rouen") // Rouen est déjà dans staticPages
    .map((c) => ({
      url: `${baseUrl}${c.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));

  // Pages programmatic SEO /agence-web-rouen/[secteur]
  const sectorPages: MetadataRoute.Sitemap = Object.keys(await getSectors()).map((secteur) => ({
    url: `${baseUrl}/agence-web-rouen/${secteur}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Pages auteur individuelles (E-E-A-T)
  const authorPages: MetadataRoute.Sitemap = (await getTeam()).map(({ slug }) => ({
    url: `${baseUrl}/equipe/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Pages catégorie blog (5 catégories)
  const blogCategoryPages: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${baseUrl}/blog/category/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  // Pages tag blog (uniquement tags avec ≥3 articles)
  const blogTagPages: MetadataRoute.Sitemap = (await getIndexableTagSlugs()).map((slug) => ({
    url: `${baseUrl}/blog/tag/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.55,
  }));

  // Comparator pages (commercial intent élevé)
  const comparatorPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/comparateur`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...COMPARATOR_SLUGS.map((slug) => ({
      url: `${baseUrl}/comparateur/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  // Lexique (definitions courtes pour AI search + long-tail SEO)
  const lexiquePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/lexique`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    ...Object.keys(await getGlossary()).map((slug) => ({
      url: `${baseUrl}/lexique/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  const conversionPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/studio`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/calculateur`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
  ];

  return [
    ...staticPages,
    ...authorPages,
    ...cityPages,
    ...sectorPages,
    ...comparatorPages,
    ...lexiquePages,
    ...conversionPages,
    ...servicePages,
    ...techPages,
    ...blogIndex,
    ...blogCategoryPages,
    ...blogTagPages,
    ...blogArticles,
  ];
}
