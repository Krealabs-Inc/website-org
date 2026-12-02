import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SectionLabel } from "@/components/home/premium/fill";
import { DeviceStage } from "@/components/home/premium/device-stage";
import { getProjects } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

/*
 * Building blocks of the services and technologies pages, in the home
 * page's language: numbered small capitals, large editorial type on the
 * 12-column grid, full-width Bocage / Prairie bands, real captures.
 * Styles: kp-* (globals.css) and kps-* (app/(site)/services/premium-services.css).
 */

export type Tone = "ivoire" | "prairie" | "bocage";

const TONE: Record<Tone, string> = {
  ivoire: "",
  prairie: "kp-prairie",
  bocage: "kp-bocage kl-expressif",
};

/** A page section on one of the three backgrounds. */
export function Band({
  tone = "ivoire",
  id,
  labelledBy,
  className,
  children,
}: {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("kp-section", TONE[tone], className)}>
      <div className="kp-wrap">{children}</div>
    </section>
  );
}

/** Section heading: numbered label on the left, large title (and text) on the right. */
export function SectionHead({
  n,
  label,
  id,
  title,
  text,
  className,
}: {
  n: string;
  label: string;
  id?: string;
  title: ReactNode;
  text?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("kp-grid mb-[clamp(48px,6vw,96px)] gap-y-6", className)} data-scroll data-reveal="up">
      <SectionLabel n={n} className="col-span-12 lg:col-span-3 lg:pt-4">
        {label}
      </SectionLabel>
      <div className="col-span-12 lg:col-span-9">
        <h2 id={id} className="kp-h2">
          {title}
        </h2>
        {text ? <div className="kp-body mt-8 max-w-[60ch] space-y-4">{text}</div> : null}
      </div>
    </div>
  );
}

export type ListItem = { title: string; description: string; meta?: string };

/** Editorial numbered list: number, title, text; a rule between lines. */
export function NumberedList({ items, metaLabel }: { items: ListItem[]; metaLabel?: string }) {
  return (
    <ol className="kps-list" data-scroll data-reveal="stagger">
      {items.map((it, i) => (
        <li key={it.title} className="kp-grid">
          <span className="kp-label col-span-2 pt-[0.5em] md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="kp-h3 col-span-10 md:col-span-5 lg:col-span-4">{it.title}</h3>
          <div className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
            <p className="kp-body">{it.description}</p>
            {it.meta ? (
              <p className="mt-4">
                {metaLabel ? <span className="kp-label kp-muted mr-3">{metaLabel}</span> : null}
                <span className="kp-caption font-semibold">{it.meta}</span>
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Steps (method) in columns, each under a rule: used on a Bocage band. */
export function StepColumns({ steps }: { steps: { title: string; description: string }[] }) {
  const cols = steps.length >= 4 ? "md:col-span-6 lg:col-span-3" : "md:col-span-4";
  return (
    <ol className="kps-cols kp-grid gap-y-12" data-scroll data-reveal="stagger">
      {steps.map((s, i) => (
        <li key={s.title} className={cn("col-span-12", cols)}>
          <p className="kp-label">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="kp-h3 mt-6">{s.title}</h3>
          <p className="kp-body mt-3">{s.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** A method section: full-width Bocage band, heading, then the steps. */
export function MethodBand({
  n,
  label = "Méthode",
  title,
  text,
  steps,
}: {
  n: string;
  label?: string;
  title: ReactNode;
  text?: ReactNode;
  steps: { title: string; description: string }[];
}) {
  return (
    <Band tone="bocage" id="methode" labelledBy="methode-title">
      <SectionHead n={n} label={label} id="methode-title" title={title} text={text} />
      <StepColumns steps={steps} />
    </Band>
  );
}

/** Tools as a spec table: category, name, what it is for. */
export function StackTable({
  items,
  compact = false,
}: {
  items: { name: string; kind?: string; tagline: string; note?: string }[];
  compact?: boolean;
}) {
  return (
    <ul className={cn("kps-list", compact && "kps-list--compact")} data-scroll data-reveal="stagger">
      {items.map((it) => (
        <li key={it.name} className="kp-grid items-baseline">
          <p className="kp-label kp-muted col-span-12 md:col-span-3">{it.kind ?? ""}</p>
          <p className="kp-h3 col-span-12 md:col-span-4">{it.name}</p>
          <p className="kp-body col-span-12 md:col-span-5">
            {it.tagline}
            {it.note ? <span className="kp-label mt-2 block">{it.note}</span> : null}
          </p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Projects related to a service, shown as on the home page: the real
 * desktop and phone captures on a flat stage, the name, sector and summary.
 */
export async function ServiceProjects({
  n,
  label,
  title,
  slugs,
}: {
  n: string;
  label: string;
  title: ReactNode;
  slugs: string[];
}) {
  const all = await getProjects();
  const projects = slugs.flatMap((s) => all.filter((p) => p.slug === s));
  if (projects.length === 0) return null;
  return (
    <Band id="realisations" labelledBy="realisations-title">
      <SectionHead n={n} label={label} id="realisations-title" title={title} />
      <ul className="kp-grid gap-y-16">
        {projects.map((p) => (
          <li key={p.slug} className="col-span-12 md:col-span-6">
            <Link href={`/clients#${p.slug}`} className="kp-case group block" aria-label={`Voir le projet ${p.name}`}>
              <DeviceStage slug={p.slug} name={p.name} className="kp-plain !aspect-[16/11]" />
            </Link>
            <p className="kp-label kp-muted mt-6">
              {p.sector} · {p.format}
            </p>
            <h3 className="kp-h3 mt-3">{p.name}</h3>
            <p className="kp-body mt-3 max-w-[52ch]">{p.summary}</p>
            <Link href={`/clients#${p.slug}`} className="kp-link mt-3">
              Voir le projet
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/clients" className="kp-link mt-[clamp(48px,5vw,80px)]">
        Voir toutes les réalisations
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </Band>
  );
}

/** Large linked rows, like the home page's service lines. */
export function LinkRows({
  items,
  heading: Heading = "h3",
}: {
  items: { href: string; name: string; kicker?: string; title?: string; description?: string; external?: boolean }[];
  /** Level of the line names in the page outline. */
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="kps-rows" data-scroll data-reveal="stagger">
      {items.map((it, i) => (
        <li key={it.href + it.name}>
          <Link
            href={it.href}
            className="kps-row group"
            {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className="kp-label pt-[0.6em] lg:pt-[1.1em]">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              {it.kicker ? <p className="kp-label kp-muted mb-3">{it.kicker}</p> : null}
              <Heading className="kps-row-name">{it.name}</Heading>
            </div>
            <div className="col-start-2 min-w-0 lg:col-start-auto lg:pt-2">
              {it.title ? <p className="kp-h3">{it.title}</p> : null}
              {it.description ? <p className={cn("kp-body", it.title && "mt-3")}>{it.description}</p> : null}
            </div>
            <ArrowUpRight className="col-start-3 row-start-1 size-7 lg:col-start-4 lg:size-9" aria-hidden />
            {it.external ? <span className="sr-only"> (nouvel onglet)</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
