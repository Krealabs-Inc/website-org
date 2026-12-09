import Link from "next/link";
import Image from "next/image";

import { getTeam } from "@/lib/content/team";
import { withTeamCount } from "@/lib/team-count";
import { SectionLabel } from "./fill";

/**
 * Équipe: duotone Bocage portraits, first name and role. Read from
 * Directus (cached, tag "team"), like /equipe: an edit there refreshes both.
 */
export async function KpTeam({ title, text, n = "05" }: { title: string; text: string; n?: string }) {
  const team = await getTeam();
  const members = team.filter((m) => m.photo).slice(0, 4);
  const intro = (
    <>
      <SectionLabel n={n}>Équipe</SectionLabel>
      <h2 id="kp-team-title" className="kp-h2 mt-8">
        {title}
      </h2>
    </>
  );
  const portraits = (cls: string, sizes: string) =>
    members.map((m) => (
      <li key={m.slug} className={cls}>
        <Link href={`/equipe/${m.slug}`} className="block">
          <div className="kp-portrait">
            <Image src={m.photo!} alt={`Portrait de ${m.name}`} fill sizes={sizes} />
          </div>
          <p className="kp-h3 mt-5">{m.name.split(" ")[0]}</p>
          <p className="kp-caption mt-1">{m.role.replace(/^Associé · /, "")}</p>
        </Link>
      </li>
    ));

  // One or two partners: the title and text on the left, the portraits on
  // the right, so the row is full. Three and more: title above, a row of four.
  if (members.length <= 2) {
    return (
      <section className="kp-section" aria-labelledby="kp-team-title">
        <div className="kp-wrap kp-grid items-end gap-y-12">
          <div className="col-span-12 lg:col-span-5" data-scroll data-reveal="up">
            {intro}
            <p className="kp-body mt-8 max-w-[44ch]">{withTeamCount(text, team.length)}</p>
          </div>
          <ul className="col-span-12 grid grid-cols-2 gap-[clamp(16px,2vw,32px)] lg:col-span-6 lg:col-start-7" data-scroll data-reveal="stagger">
            {portraits("", "(min-width: 1024px) 24vw, 45vw")}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="kp-section" aria-labelledby="kp-team-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(56px,6vw,104px)] items-end gap-y-8" data-scroll data-reveal="up">
          <div className="col-span-12 lg:col-span-8">{intro}</div>
          <p className="kp-body col-span-12 lg:col-span-4">{withTeamCount(text, team.length)}</p>
        </div>
        <ul className="kp-grid gap-y-12" data-scroll data-reveal="stagger">
          {portraits("col-span-6 lg:col-span-3", "(min-width: 1024px) 22vw, 45vw")}
        </ul>
      </div>
    </section>
  );
}
