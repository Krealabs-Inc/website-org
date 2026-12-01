import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { SectorData } from "@/lib/sectors";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Links to the Rouen sector pages (/agence-web-rouen/[secteur]). Without them
 * these pages were reachable only through the sitemap.
 */
export function SectorLinks({
  sectors,
  current,
  eyebrow = "Par métier",
  title,
}: {
  sectors: Record<string, SectorData>;
  current?: string;
  eyebrow?: string;
  title: React.ReactNode;
}) {
  const list = Object.values(sectors).filter((s) => s.slug !== current);
  if (list.length === 0) return null;
  return (
    <section className="section-y border-t border-[var(--border)]">
      <Container>
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <h2 className="text-h2 max-w-3xl">{title}</h2>
        <ul className="city-tags city-tags-links mt-8">
          {list.map((s) => (
            <li key={s.slug}>
              <Link href={`/agence-web-rouen/${s.slug}`}>{capitalize(s.namePlural)}</Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
