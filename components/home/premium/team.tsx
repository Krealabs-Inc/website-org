import Link from "next/link";
import Image from "next/image";

import { getTeam } from "@/lib/content/team";
import { withTeamCount } from "@/lib/team-count";
import { SectionLabel } from "./fill";

/**
 * Équipe: four duotone Bocage portraits, first name and role. Read from
 * Directus (cached, tag "team"), like /equipe: an edit there refreshes both.
 */
export async function KpTeam({ title, text, n = "05" }: { title: string; text: string; n?: string }) {
  const team = await getTeam();
  const members = team.filter((m) => m.photo).slice(0, 4);
  // Two portraits take a third each instead of leaving half the row empty.
  const col = members.length <= 2 ? "col-span-6 lg:col-span-4" : "col-span-6 lg:col-span-3";
  return (
    <section className="kp-section" aria-labelledby="kp-team-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(56px,6vw,104px)] items-end gap-y-8" data-scroll data-reveal="up">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel n={n}>Équipe</SectionLabel>
            <h2 id="kp-team-title" className="kp-h2 mt-8">
              {title}
            </h2>
          </div>
          <p className="kp-body col-span-12 lg:col-span-4">{withTeamCount(text, team.length)}</p>
        </div>
        <ul className="kp-grid gap-y-12" data-scroll data-reveal="stagger">
          {members.map((m) => (
            <li key={m.slug} className={col}>
              <Link href={`/equipe/${m.slug}`} className="block">
                <div className="kp-portrait">
                  <Image src={m.photo!} alt={`Portrait de ${m.name}`} fill sizes="(min-width: 1024px) 22vw, 45vw" />
                </div>
                <p className="kp-h3 mt-5">{m.name.split(" ")[0]}</p>
                <p className="kp-caption mt-1">{m.role.replace(/^Associé · /, "")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
