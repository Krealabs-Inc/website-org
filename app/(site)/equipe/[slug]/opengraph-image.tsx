import { ImageResponse } from "next/og";
import { loadFonts, OgSymbol } from "@/lib/og-renderers";
import { getTeamMember } from "@/lib/content/team";

export const runtime = "nodejs";
export const alt = "Profil membre de l'équipe Krealabs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OG image dynamique pour chaque page auteur /equipe/[slug].
 * Affichée par LinkedIn / Twitter / Facebook lors des partages.
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getTeamMember(slug);
  const name = member?.name || "Équipe Krealabs";
  const role = member?.role || "Fondateur · Développeur";
  const initials = member?.initials || "K";


  const accent = "#F4C21B";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#173F31",
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "72px",
          fontFamily: "Bricolage",
          color: "#F7F6F2",
          position: "relative",
        }}
      >
        {/* Grid décoratif */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(247,246,242,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(247,246,242,0.06) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            display: "flex",
          }}
        />


        {/* Container principal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Header : wordmark + breadcrumb */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <OgSymbol size={40} />
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                krealabs
              </span>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 9999,
                background: `${accent}26`,
                color: accent,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.05em",
                display: "flex",
              }}
            >
              Équipe
            </div>
          </div>

          {/* Profile */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 48,
            }}
          >
            {/* Avatar gros */}
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: 24,
                background: `linear-gradient(135deg, ${accent}40, ${accent}10)`,
                border: `2px solid ${accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 96,
                fontWeight: 700,
                color: accent,
                letterSpacing: "-0.02em",
              }}
            >
              {initials}
            </div>

            {/* Nom + role */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
              }}
            >
              <div
                style={{
                  fontSize: 86,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                  display: "flex",
                }}
              >
                {name}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontSize: 32,
                  fontWeight: 700,
                  color: accent,
                  letterSpacing: "-0.01em",
                  display: "flex",
                }}
              >
                {role}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 22,
              fontWeight: 700,
              paddingTop: 20,
              borderTop: "1px solid rgba(247,246,242,0.2)",
            }}
          >
            <span style={{ color: "rgba(247,246,242,0.85)" }}>
              Krealabs · Agence digitale Rouen
            </span>
            <span style={{ color: "rgba(247,246,242,0.8)" }}>
              krealabs.fr/equipe/{slug}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: await loadFonts(),
    },
  );
}
