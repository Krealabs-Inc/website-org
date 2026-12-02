import Link from "next/link";
import Image from "next/image";

import { TEAM } from "@/lib/team";
import { SectionLabel } from "./fill";

/** 07 — Équipe: four duotone Bocage portraits, first name and role. */
export function KpTeam({ title, text, n = "07" }: { title: string; text: string; n?: string }) {
  const members = TEAM.filter((m) => m.photo).slice(0, 4);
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
          <p className="kp-body col-span-12 lg:col-span-4">{text}</p>
        </div>
        <ul className="kp-grid gap-y-12" data-scroll data-reveal="stagger">
          {members.map((m) => (
            <li key={m.slug} className="col-span-6 lg:col-span-3">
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
