import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import type { TeamMember } from "@/lib/team";

/**
 * The partners as on the home page: duotone Bocage portraits, first name,
 * role and one line of background, each leading to the member's page.
 * `priority` for the first screen of /equipe; `compact` for smaller rows.
 */
export function TeamPortraits({
  members,
  priority = false,
  compact = false,
  headingLevel = "h2",
}: {
  members: TeamMember[];
  priority?: boolean;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Name = headingLevel;
  return (
    <ul className="kp-grid gap-y-14">
      {members.map((m) => (
        <li key={m.slug} className={compact ? "col-span-6 md:col-span-4 lg:col-span-3" : "col-span-6 lg:col-span-3"}>
          <Link href={`/equipe/${m.slug}`} className="group block">
            <div className="kp-portrait">
              {m.photo ? (
                <Image
                  src={m.photo}
                  alt={`Portrait de ${m.name}`}
                  fill
                  priority={priority}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-[clamp(40px,5vw,72px)] font-extrabold text-[var(--kl-ivoire)]">
                  {m.initials}
                </span>
              )}
            </div>
            <Name className="kp-h3 mt-5">{m.name.split(" ")[0]}</Name>
            <p className="kp-caption mt-1">{m.role}</p>
            {!compact && <p className="kp-caption kp-muted mt-3 max-w-[38ch]">{m.background}.</p>}
            <span className="kp-link kp-caption mt-2">
              <span className="sr-only">{m.name} : </span>
              Son profil
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
