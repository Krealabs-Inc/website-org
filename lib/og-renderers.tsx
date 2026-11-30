/**
 * Helpers de rendu OG images Krealabs (utilisés par app/.../opengraph-image.tsx).
 * Charte Pièces, registre expressif : fond bocage, texte lin, accent colza,
 * Bricolage Grotesque, deux pièces en débord à droite. Pas de dégradé.
 */

import { Children, Fragment, isValidElement } from "react";
import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

import { getCities, getSectors } from "@/lib/content/local";
import { COMPARATORS } from "@/lib/comparators";
import { getGlossaryEntry } from "@/lib/content/glossary";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const ACCENT = "#F4C21B"; // colza
const BG = "#173F31"; // bocage
const FG = "#F7F6F2"; // lin
const POMMIER = "#F2B8C6";

/** Bricolage Grotesque, static WOFF (Satori reads neither WOFF2 nor variable fonts). */
export async function loadFonts() {
  const [w700, w800] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/bricolage/bricolage-700.woff")),
    readFile(join(process.cwd(), "public/fonts/bricolage/bricolage-800.woff")),
  ]);
  return [
    { name: "Bricolage", data: w700, weight: 700 as const, style: "normal" as const },
    { name: "Bricolage", data: w800, weight: 800 as const, style: "normal" as const },
  ];
}

/** The symbol: square (lin on bocage), disc, quarter disc. */
export function OgSymbol({ size = 40, square = FG }: { size?: number; square?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="46" height="46" fill={square} />
      <circle cx="77" cy="23" r="23" fill={ACCENT} />
      <path d="M0 54 A46 46 0 0 1 46 100 L0 100 Z" fill={POMMIER} />
    </svg>
  );
}

function Shell({
  badge,
  children,
  footer,
}: {
  badge: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: BG,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px",
        fontFamily: "Bricolage",
        color: FG,
        position: "relative",
      }}
    >
      {/* Grille de 8 (48 px), à peine visible */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(247,246,242,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(247,246,242,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          display: "flex",
        }}
      />

      {/* Deux pièces en débord : disque colza, quart de disque pommier */}
      <div style={{ position: "absolute", right: -120, top: 150, width: 300, height: 300, borderRadius: 9999, background: ACCENT, display: "flex" }} />
      <svg width="240" height="240" viewBox="0 0 100 100" style={{ position: "absolute", right: 0, bottom: 0 }}>
        <path d="M100 0 A100 100 0 0 0 0 100 L100 100 Z" fill={POMMIER} />
      </svg>

      {/* Header : wordmark + badge */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
          marginBottom: "auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <OgSymbol size={40} />
          <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.045em" }}>
            krealabs
          </span>
        </div>
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 9999,
            background: POMMIER,
            color: "#111412",
            fontSize: 22,
            fontWeight: 700,
            display: "flex",
          }}
        >
          {badge}
        </div>
      </div>

      {/* Body */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: 20,
            borderTop: "1px solid rgba(247,246,242,0.2)",
            fontSize: 22,
            fontWeight: 700,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "rgba(247,246,242,0.8)",
            marginTop: "40px",
          }}
        >
          {/* Satori rend un fragment comme un seul bloc inline : on déplie
              ses enfants pour que space-between écarte bien les deux côtés. */}
          {isValidElement<{ children?: React.ReactNode }>(footer) &&
          footer.type === Fragment
            ? Children.toArray(footer.props.children)
            : footer}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// Renderers spécifiques par route
// =============================================================================

export async function renderCityOg(slug: string): Promise<ImageResponse> {
  const city = (await getCities())[slug];
  if (!city) {
    return renderFallbackOg("Agence web Krealabs");
  }

  const title = `Agence web ${city.cityArticle}`;

  return new ImageResponse(
    Shell({
      badge: city.region,
      children: (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 90,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              display: "flex",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              fontWeight: 700,
              color: ACCENT,
              letterSpacing: "-0.01em",
              display: "flex",
            }}
          >
            {city.name} {city.postalCode} · {city.department}
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · Studio digital</span>
          <span>krealabs.fr{city.path}</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

export async function renderSectorOg(slug: string): Promise<ImageResponse> {
  const sector = (await getSectors())[slug];
  if (!sector) {
    return renderFallbackOg("Agence web Rouen");
  }

  return new ImageResponse(
    Shell({
      badge: "Spécialité secteur",
      children: (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "rgba(247,246,242,0.8)",
              marginBottom: 14,
              display: "flex",
            }}
          >
            Agence web pour
          </div>
          <div
            style={{
              fontSize: 86,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              display: "flex",
              color: ACCENT,
            }}
          >
            {sector.namePlural}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 30,
              fontWeight: 700,
              display: "flex",
            }}
          >
            à Rouen et en Normandie
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · Programmatic SEO</span>
          <span>krealabs.fr/agence-web-rouen/{slug}</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

export async function renderComparatorOg(slug: string): Promise<ImageResponse> {
  const c = COMPARATORS[slug];
  if (!c) return renderFallbackOg("Comparateurs Krealabs");

  return new ImageResponse(
    Shell({
      badge: "Comparateur",
      children: (
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div
            style={{
              flex: 1,
              padding: "32px 36px",
              borderRadius: 24,
              background: "rgba(247,246,242,0.06)",
              border: "1px solid rgba(247,246,242,0.18)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.025em" }}>
              {c.a.name}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 20,
                fontWeight: 700,
                color: "rgba(247,246,242,0.8)",
                display: "flex",
              }}
            >
              {c.a.tagline}
            </div>
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: ACCENT,
              display: "flex",
            }}
          >
            vs
          </div>

          <div
            style={{
              flex: 1,
              padding: "32px 36px",
              borderRadius: 24,
              background: "rgba(247,246,242,0.06)",
              border: "1px solid rgba(247,246,242,0.18)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.025em" }}>
              {c.b.name}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 20,
                fontWeight: 700,
                color: "rgba(247,246,242,0.8)",
                display: "flex",
              }}
            >
              {c.b.tagline}
            </div>
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · Choix techniques</span>
          <span>krealabs.fr/comparateur/{slug}</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

export async function renderLexiqueOg(slug: string): Promise<ImageResponse> {
  const entry = await getGlossaryEntry(slug);
  if (!entry) return renderFallbackOg("Lexique du web");

  return new ImageResponse(
    Shell({
      badge: entry.category,
      children: (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "rgba(247,246,242,0.8)",
              marginBottom: 18,
              display: "flex",
            }}
          >
            Lexique du web · Définition
          </div>
          <div
            style={{
              fontSize: entry.term.length > 30 ? 64 : 86,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              display: "flex",
              color: ACCENT,
            }}
          >
            {entry.term}
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · krealabs.fr/lexique</span>
          <span>{`/${slug}`}</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

export async function renderCalculatorOg(): Promise<ImageResponse> {
  return new ImageResponse(
    Shell({
      badge: "Calculateur",
      children: (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "rgba(247,246,242,0.8)",
              marginBottom: 18,
              display: "flex",
            }}
          >
            Combien coûte votre projet web ?
          </div>
          <div
            style={{
              fontSize: 90,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              display: "flex",
            }}
          >
            Estimation
            <br />
            en 60 <span style={{ color: ACCENT }}>secondes</span>
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · Fourchette indicative basée sur le marché normand 2026</span>
          <span>krealabs.fr/calculateur</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

/**
 * Carte générique pour les pages éditoriales (services, technologies,
 * équipe, légal…) : reprend le h1 de la page, la première ligne en blanc,
 * la seconde en accent, comme l'<em> du titre à l'écran.
 */
export async function renderPageOg({
  badge,
  lines,
  subtitle,
  path,
}: {
  badge: string;
  lines: [string] | [string, string];
  subtitle: string;
  path: string;
}): Promise<ImageResponse> {
  const longest = Math.max(...lines.map((l) => l.length));
  const fontSize = longest > 30 ? 64 : longest > 22 ? 76 : 88;

  return new ImageResponse(
    Shell({
      badge,
      children: (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {lines.map((line, i) => (
            <div
              key={line}
              style={{
                fontSize,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.045em",
                color: i === 1 ? ACCENT : FG,
                display: "flex",
              }}
            >
              {line}
            </div>
          ))}
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              fontWeight: 700,
              color: "rgba(247,246,242,0.8)",
              letterSpacing: "-0.01em",
              display: "flex",
            }}
          >
            {subtitle}
          </div>
        </div>
      ),
      footer: (
        <>
          <span>Krealabs · Agence web à Rouen</span>
          <span>{`krealabs.fr${path}`}</span>
        </>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}

async function renderFallbackOg(label: string): Promise<ImageResponse> {
  return new ImageResponse(
    Shell({
      badge: "Krealabs",
      children: (
        <div style={{ fontSize: 86, fontWeight: 800, letterSpacing: "-0.045em", display: "flex" }}>
          {label}
        </div>
      ),
    }),
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}
