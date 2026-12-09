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
  // One or two partners: each takes half the row, the portrait beside the
  // presentation (bio, specialties), instead of two small columns and an
  // empty half. Three and more: the usual row of portraits.
  if (!compact && members.length <= 2) {
    return (
      <ul className="kp-grid gap-y-16">
        {members.map((m) => (
          <li key={m.slug} className="col-span-12 md:col-span-6">
            <Link href={`/equipe/${m.slug}`} className="group grid grid-cols-2 gap-[clamp(16px,2vw,32px)]">
              <Portrait m={m} priority={priority} sizes="(min-width: 768px) 24vw, 45vw" />
              <div className="flex flex-col">
                <Name className="kp-h3">{m.name.split(" ")[0]}</Name>
                <p className="kp-caption mt-1">{m.role}</p>
                <p className="kp-body mt-5 hidden lg:block">{m.bio}</p>
                <p className="kp-caption kp-muted mt-4 lg:hidden">{m.background}.</p>
                {m.specialties.length > 0 && (
                  <p className="kp-label mt-5">{m.specialties.slice(0, 3).join(" · ")}</p>
                )}
                <span className="kp-link kp-caption mt-auto pt-5">
                  <span className="sr-only">{m.name} : </span>
                  Son profil
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="kp-grid gap-y-14">
      {members.map((m) => (
        <li key={m.slug} className={compact ? "col-span-6 md:col-span-4 lg:col-span-3" : "col-span-6 lg:col-span-3"}>
          <Link href={`/equipe/${m.slug}`} className="group block">
            <Portrait m={m} priority={priority} sizes="(min-width: 1024px) 22vw, 45vw" />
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

/** Duotone Bocage portrait, or the initials when there is no photo. */
function Portrait({ m, priority, sizes }: { m: TeamMember; priority: boolean; sizes: string }) {
  return (
    <div className="kp-portrait">
      {m.photo ? (
        <Image src={m.photo} alt={`Portrait de ${m.name}`} fill priority={priority} sizes={sizes} />
      ) : (
        <span className="absolute inset-0 grid place-items-center text-[clamp(40px,5vw,72px)] font-extrabold text-[var(--kl-ivoire)]">
          {m.initials}
        </span>
      )}
    </div>
  );
}
