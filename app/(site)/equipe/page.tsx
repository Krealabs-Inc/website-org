import { Metadata } from "next";

import { PersonSchema } from "@/components/seo/person-schema";
import { AmbientVideo } from "@/components/media/ambient-video";
import { TeamPortraits } from "@/components/team/team-portraits";
import { SectionLabel } from "@/components/home/premium/fill";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { TEAM_PAGE } from "@/lib/page-texts/team-page";
import { UPCOMING_TEAM } from "@/lib/team";
import { getTeam } from "@/lib/content/team";
import { withTeamCount, withTeamCountAll } from "@/lib/team-count";

/** Inner pages carry no accented word: emphasis from the CMS renders as plain text. */
const plain = (text: string) => rich(text, "[font-weight:inherit]");

export async function generateMetadata(): Promise<Metadata> {
  const n = (await getTeam()).length;
  const description = withTeamCount(
    "Krealabs, c'est un collectif de {nombre} associé{s} basé à Rouen. Une agence à taille humaine, joignable directement, qui code vos projets de A à Z.",
    n,
  );
  return {
    title: "L'équipe : les associés derrière Krealabs (Rouen)",
    description,
    alternates: { canonical: "https://krealabs.fr/equipe" },
    openGraph: {
      title: "L'équipe : les associés derrière Krealabs (Rouen)",
      description,
      url: "https://krealabs.fr/equipe",
      type: "website",
    },
  };
}

export default async function EquipePage() {
  const team = await getTeam();
  // Texts may mention the team size: {n}, {nombre}, {Nombre}, {s}.
  const t = withTeamCountAll(await getPageTexts(TEAM_PAGE), team.length);
  const baseUrl = "https://krealabs.fr";

  return (
    <main className="kp">
      <PersonSchema persons={team.map((member) => ({
        name: member.name,
        jobTitle: member.role,
        image: member.photo?.startsWith("http") ? member.photo : member.photo ? `${baseUrl}${member.photo}` : undefined,
        url: `${baseUrl}/equipe/${member.slug}`,
        bio: member.bio,
        sameAs: [member.github, member.linkedin, member.twitter].filter((url): url is string => Boolean(url)),
        knowsAbout: member.knowsAbout,
      }))} />

      {/* HERO: the title, the facts, then the faces */}
      <section id="collectif" className="scroll-mt-28 pt-32 pb-[var(--kl-section)] md:pt-40" aria-labelledby="team-title">
        <div className="kp-wrap">
          <div className="kp-grid items-end gap-y-10">
            <div className="col-span-12 lg:col-span-8 kp-rise">
              <SectionLabel n="01">Équipe</SectionLabel>
              <h1 id="team-title" className="kp-h1 mt-8">{plain(t.title)}</h1>
            </div>
            <dl className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-4">
              {t.band.map((b) => (
                <div key={b.label} className="border-t border-[var(--kl-encre)] pt-4">
                  <dt className="sr-only">{b.label}</dt>
                  <dd>
                    <span className="block text-[clamp(36px,3.6vw,56px)] font-extrabold leading-none tracking-[-0.04em] tabular-nums">{b.value}</span>
                    <span className="kp-caption mt-2 block" aria-hidden>{b.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-[clamp(64px,7vw,120px)]">
            <TeamPortraits members={team} priority />
          </div>
          {UPCOMING_TEAM.length > 0 && (
            <ul className="kp-grid mt-16 gap-y-10">
              {UPCOMING_TEAM.map((member) => (
                <li key={member.initials} className="col-span-12 border-t border-[var(--kl-encre)] pt-5 md:col-span-6 lg:col-span-4">
                  <p className="kp-h3">{member.name}</p>
                  <p className="kp-caption mt-2">{member.role}</p>
                  <p className="kp-body mt-3">{member.teaser}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* WHY: on a Bocage band, the film beside the promise */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="team-why-title">
        <div className="kp-wrap kp-grid items-center gap-y-12">
          <div className="col-span-12 lg:col-span-4" data-scroll data-reveal="up">
            <SectionLabel n="02">{t.whyEyebrow}</SectionLabel>
            <h2 id="team-why-title" className="kp-h2 mt-8">{plain(t.whyTitle)}</h2>
            <p className="kp-body mt-8">{t.whyText}</p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6" data-scroll data-reveal="up">
            <AmbientVideo
              src="/videos/grosse-agence.mp4"
              poster="/videos/grosse-agence.jpg"
              label="Animation : une demande qui se déforme d’intermédiaire en intermédiaire, puis livrée telle quelle chez Krealabs"
              transcript={withTeamCount("Dans une grande agence, votre demande passe de main en main. La cliente demande un bouton bleu ; le message passe par le commercial, le chef de projet, le directeur de compte, le comité de validation, la direction artistique et le prestataire, et devient un carrousel rose animé, livré le trimestre prochain. Plus il y a d’intermédiaires, plus le message se perd. Chez Krealabs, {n} associé{s} : vous parlez directement à ceux qui codent. La cliente demande un bouton bleu, c’est noté, et le bouton bleu est livré comme demandé.", team.length)}
            />
          </div>
        </div>
      </section>

      {/* VALUES: an editorial numbered list */}
      <section className="kp-section" aria-labelledby="team-values-title">
        <div className="kp-wrap">
          <div className="kp-grid items-end gap-y-8" data-scroll data-reveal="up">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel n="03">{t.valuesEyebrow}</SectionLabel>
              <h2 id="team-values-title" className="kp-h2 mt-8">{plain(t.valuesTitle)}</h2>
            </div>
            <p className="kp-body col-span-12 lg:col-span-4 lg:col-start-9">{t.valuesText}</p>
          </div>
          <ol className="mt-[clamp(56px,6vw,104px)] border-t border-[var(--kl-encre)]" data-scroll data-reveal="stagger">
            {t.values.map((value, index) => (
              <li key={value.title} className="kp-grid gap-y-3 border-b border-[var(--kl-encre)] py-[clamp(28px,3vw,48px)]">
                <p className="kp-label col-span-12 lg:col-span-3">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden>—</span>
                  <span>{value.label}</span>
                </p>
                <h3 className="col-span-12 text-[clamp(30px,3.6vw,56px)] font-bold leading-[1.02] tracking-[-0.035em] lg:col-span-5">{value.title}</h3>
                <p className="kp-body col-span-12 lg:col-span-4">{value.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PageCta t={t} />
    </main>
  );
}
