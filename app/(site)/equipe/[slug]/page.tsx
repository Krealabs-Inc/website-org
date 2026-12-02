import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { TeamPortraits } from "@/components/team/team-portraits";
import { ServiceCta } from "@/components/services/service-cta";
import { PersonSchema } from "@/components/seo/person-schema";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { getTeam } from "@/lib/content/team";
import { getPublishedPosts } from "@/lib/content/posts";

const BASE_URL = "https://krealabs.fr";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getTeam()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeam();
  const member = team.find((m) => m.slug === slug);
  if (!member) return {};

  const image = member.photo?.startsWith("http")
    ? member.photo
    : member.photo
      ? `${BASE_URL}${member.photo}`
      : undefined;

  return {
    title: { absolute: member.metaTitle },
    description: member.metaDescription,
    alternates: { canonical: `${BASE_URL}/equipe/${slug}` },
    openGraph: {
      title: member.metaTitle,
      description: member.metaDescription,
      url: `${BASE_URL}/equipe/${slug}`,
      type: "profile",
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const team = await getTeam();
  const member = team.find((m) => m.slug === slug);
  if (!member) notFound();

  const image = member.photo?.startsWith("http")
    ? member.photo
    : member.photo
      ? `${BASE_URL}${member.photo}`
      : undefined;

  const sameAs = [member.github, member.linkedin, member.twitter, member.website]
    .filter((v): v is string => Boolean(v));

  // Articles signés par cet auteur (E-E-A-T : preuve d'expertise)
  const authoredPosts = (await getPublishedPosts()).filter((p) => p.author.name === member.name);

  // Autre(s) membre(s) de l'équipe pour cross-link
  const otherMembers = team.filter((m) => m.slug !== slug);
  const index = team.findIndex((m) => m.slug === slug);

  return (
    <main className="kp">
      <PersonSchema
        persons={[
          {
            name: member.name,
            jobTitle: member.role,
            image,
            url: `${BASE_URL}/equipe/${member.slug}`,
            bio: member.longBio,
            sameAs,
            knowsAbout: member.knowsAbout,
          },
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: BASE_URL },
          { name: "L'équipe", url: `${BASE_URL}/equipe` },
          { name: member.name, url: `${BASE_URL}/equipe/${member.slug}` },
        ]}
      />

      {/* PORTRAIT: an editorial profile, the portrait beside the words */}
      <section className="pt-28 pb-[var(--kl-section)] md:pt-32" aria-labelledby="profile-name">
        <div className="kp-wrap">
          <Link href="/equipe" className="kp-link kp-caption mb-10">
            <ArrowLeft className="size-4" aria-hidden />
            L’équipe
          </Link>
          <div className="kp-grid items-end gap-y-8 kp-rise">
            <p className="kp-label col-span-12">
              <span className="shrink-0 whitespace-nowrap">
                {String(index + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}
              </span>
              <span aria-hidden className="shrink-0">—</span>
              <span>{member.role}</span>
            </p>
            <h1 id="profile-name" className="kp-h1 col-span-12">{member.name}</h1>
          </div>
          <div className="kp-grid mt-[clamp(48px,6vw,96px)] items-start gap-y-12">
            <div className="col-span-12 md:col-span-6 lg:col-span-5">
              <div className="kp-portrait">
                {member.photo ? (
                  <Image src={member.photo} alt={`Portrait de ${member.name}`} fill priority sizes="(min-width: 1024px) 38vw, (min-width: 768px) 48vw, 90vw" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-[clamp(56px,8vw,120px)] font-extrabold text-[var(--kl-ivoire)]">{member.initials}</span>
                )}
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
              <blockquote className="text-[clamp(30px,3.4vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">« {member.loves} »</blockquote>
              <p className="kp-body mt-10">{member.longBio}</p>
              <p className="kp-caption kp-muted mt-8">
                {member.location} · {member.yearsExperience} ans d’expérience
              </p>
              {sameAs.length > 0 && (
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
                  {member.github && <a href={member.github} target="_blank" rel="noopener noreferrer" className="kp-link">GitHub<ArrowUpRight className="size-4" aria-hidden /><span className="sr-only"> (nouvel onglet)</span></a>}
                  {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="kp-link">LinkedIn<ArrowUpRight className="size-4" aria-hidden /><span className="sr-only"> (nouvel onglet)</span></a>}
                  {member.website && <a href={member.website} target="_blank" rel="noopener noreferrer" className="kp-link">Site personnel<ArrowUpRight className="size-4" aria-hidden /><span className="sr-only"> (nouvel onglet)</span></a>}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SPEC SHEET: on a Prairie band */}
      <section className="kp-prairie kp-section !py-[clamp(88px,9vw,160px)]" aria-label={`Spécialités de ${member.name.split(" ")[0]}`}>
        <div className="kp-wrap">
          <dl className="kp-grid gap-y-12" data-scroll data-reveal="stagger">
            {[
              ["Spécialités", member.specialties],
              ["Au quotidien", member.stack],
              ["Sujets", member.knowsAbout],
            ].map(([label, list], i) => (
              <div key={label as string} className="col-span-12 border-t border-[var(--kl-encre)] pt-5 md:col-span-4">
                <dt className="kp-label">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden>—</span>
                  <span>{label as string}</span>
                </dt>
                <dd className="mt-6">
                  <ul className="space-y-2">
                    {(list as string[]).map((item) => (
                      <li key={item} className="kp-body font-semibold">{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SIGNED ARTICLES */}
      {authoredPosts.length > 0 && (
        <section className="kp-section" aria-labelledby="profile-posts-title">
          <div className="kp-wrap">
            <h2 id="profile-posts-title" className="kp-label">
              {authoredPosts.length} article{authoredPosts.length > 1 ? "s" : ""} signé{authoredPosts.length > 1 ? "s" : ""} sur le blog
            </h2>
            <ol className="mt-8 border-t border-[var(--kl-encre)]">
              {authoredPosts.slice(0, 9).map((post, i) => (
                <li key={post.slug} className="border-b border-[var(--kl-encre)]/25">
                  <Link href={`/blog/${post.slug}`} className="group kp-grid min-h-[44px] items-baseline gap-y-2 py-6">
                    <span className="kp-label col-span-2 tabular-nums md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="col-span-10 text-[clamp(22px,2vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em] transition-transform duration-500 ease-[var(--kl-ease-out)] group-hover:translate-x-2 md:col-span-7">{post.title}</span>
                    <span className="kp-caption kp-muted col-span-10 col-start-3 md:col-span-4 md:col-start-auto md:text-right">
                      {post.category} · {post.date} · {post.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            {authoredPosts.length > 9 && (
              <Link href="/blog" className="kp-link mt-6">
                Tous les articles
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </div>
        </section>
      )}

      {/* THE OTHER PARTNERS */}
      {otherMembers.length > 0 && (
        <section className={`kp-section ${authoredPosts.length > 0 ? "border-t border-[var(--kl-encre)]/15" : ""}`} aria-labelledby="profile-others-title">
          <div className="kp-wrap">
            <h2 id="profile-others-title" className="kp-h2 mb-[clamp(40px,5vw,80px)]">
              {otherMembers.length > 1 ? "Les autres associés" : "L’autre associé"}
            </h2>
            <TeamPortraits members={otherMembers} compact headingLevel="h3" />
          </div>
        </section>
      )}

      <ServiceCta
        eyebrow="La prochaine rencontre"
        title="Parlons de votre projet."
        description={`Premier échange offert, en visio ou à Rouen, avec ${member.name.split(" ")[0]} et le reste de l’équipe.`}
        primaryLabel="Parler de mon projet"
        secondaryLabel={null}
      />
    </main>
  );
}
