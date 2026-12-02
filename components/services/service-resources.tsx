import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionLabel } from "@/components/home/premium/fill";

interface ResourceLink {
  href: string;
  title: string;
  /** Petit label de contexte (catégorie / type) */
  kicker?: string;
}

interface ServiceResourcesProps {
  title?: React.ReactNode;
  eyebrow?: string;
  /** Section number shown before the label. */
  number?: string;
  /** No top spacing: right after a section on the same background. */
  flush?: boolean;
  articles: ResourceLink[];
}

/**
 * Section "Pour aller plus loin" sur les pages services - câble le hub
 * (page service) vers ses spokes (articles blog). Complète le maillage
 * hub-and-spoke et fait découvrir la profondeur éditoriale depuis les
 * pages commerciales. An editorial list of links, one per line.
 */
export function ServiceResources({
  title = "Pour aller plus loin",
  eyebrow = "Ressources",
  number,
  flush = false,
  articles,
}: ServiceResourcesProps) {
  if (articles.length === 0) return null;

  return (
    <section className={flush ? "kp-section !pt-0" : "kp-section"} aria-labelledby="ressources-title">
      <div className="kp-wrap kp-grid gap-y-12">
        <div className="col-span-12 lg:col-span-4" data-scroll data-reveal="up">
          {number ? <SectionLabel n={number}>{eyebrow}</SectionLabel> : <p className="kp-label">{eyebrow}</p>}
          <h2 id="ressources-title" className="kp-h2 mt-8">
            {title}
          </h2>
        </div>
        <ul className="col-span-12 border-t border-[var(--kl-encre)] lg:col-span-8" data-scroll data-reveal="stagger">
          {articles.map((a) => (
            <li key={a.href} className="border-b border-[var(--kl-encre)]">
              <Link
                href={a.href}
                className="group grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-2 py-6 md:grid-cols-[10rem_minmax(0,1fr)_auto]"
              >
                {a.kicker ? <span className="kp-label kp-muted pt-[0.5em]">{a.kicker}</span> : <span aria-hidden />}
                <span className="kp-h3 col-start-1 row-start-2 md:col-start-2 md:row-start-1">{a.title}</span>
                <ArrowUpRight
                  className="col-start-2 row-start-1 mt-1 size-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none md:col-start-3"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
