import { LocalIndex } from "@/components/local/premium";
import type { SectorData } from "@/lib/sectors";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Links to the Rouen sector pages (/agence-web-rouen/[secteur]). Without them
 * these pages were reachable only through the sitemap. Shown as an editorial
 * index; `tone` picks the band (Ivoire or Prairie) to keep the page's rhythm.
 */
export function SectorLinks({
  sectors,
  current,
  eyebrow = "Par métier",
  title,
  tone = "ivoire",
}: {
  sectors: Record<string, SectorData>;
  current?: string;
  eyebrow?: string;
  title: React.ReactNode;
  tone?: "ivoire" | "prairie";
}) {
  const list = Object.values(sectors).filter((s) => s.slug !== current);
  if (list.length === 0) return null;
  return (
    <section className={`kp-section ${tone === "prairie" ? "kp-prairie" : ""}`} aria-labelledby="kpl-sectors-links-title">
      <div className="kp-wrap">
        <div className="kp-grid mb-[clamp(40px,5vw,80px)] gap-y-6" data-scroll data-reveal="up">
          <p className="kp-label col-span-12 lg:col-span-3 lg:pt-4">{eyebrow}</p>
          <h2 id="kpl-sectors-links-title" className="kp-h2 col-span-12 lg:col-span-9">
            {title}
          </h2>
        </div>
        <LocalIndex
          items={list.map((s) => ({ href: `/agence-web-rouen/${s.slug}`, name: capitalize(s.namePlural) }))}
        />
      </div>
    </section>
  );
}
