import * as React from "react";
import Link from "next/link";

import { InnerHero } from "./inner";

interface LegalPageProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
  /** Numbers the sections (« 01 ») above each h2; off when the titles already carry « Article n ». */
  numbered?: boolean;
}

const otherPages: { label: string; href: string; title?: string }[] = [
  { label: "Mentions légales", href: "/legal/mentions-legales" },
  { label: "Politique de confidentialité", href: "/legal/politique-confidentialite" },
  { label: "CGV", href: "/legal/cgv", title: "Conditions générales de vente" },
];

export function LegalPage({
  eyebrow,
  title,
  lastUpdated,
  children,
  numbered = true,
}: LegalPageProps) {
  return (
    <main className="kp">
      <InnerHero label={eyebrow} title={title} size="md" className="!pb-[clamp(48px,5vw,88px)]">
        <p className="kp-caption kp-muted mt-8">Dernière mise à jour : {lastUpdated}</p>
      </InnerHero>

      <section className="pb-[clamp(96px,10vw,176px)]">
        <div className="kp-wrap kp-grid gap-y-14">
          <aside className="col-span-12 lg:col-span-3">
            <nav className="lg:sticky lg:top-28" aria-label="Pages légales">
              <p className="kp-label mb-4">
                <span>Pages légales</span>
              </p>
              <ul className="ki-side-nav border-t border-[var(--border-strong)]">
                {otherPages.map((p) => {
                  const current = (p.title ?? p.label) === title;
                  return (
                    <li key={p.href}>
                      <Link href={p.href} aria-current={current ? "page" : undefined}>
                        {p.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <article className={`ki-prose ${numbered ? "" : "ki-prose--plain"} col-span-12 lg:col-span-8 lg:col-start-5`}>{children}</article>
        </div>
      </section>
    </main>
  );
}

/**
 * Marqueur visuel pour les valeurs à remplir avant publication.
 * Utiliser : <Placeholder>SIRET</Placeholder>
 */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-2 py-0.5 mx-0.5 bg-[var(--kl-colza-pale)] border border-[var(--kl-colza)] text-[var(--accent)] font-mono text-[0.85em] not-italic">
      {`{{${children}}}`}
    </span>
  );
}
