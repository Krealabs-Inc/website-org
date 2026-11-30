import { ImageResponse } from "next/og";
import { loadFonts, OgSymbol } from "@/lib/og-renderers";
import { getPost } from "@/lib/content/posts";

export const runtime = "nodejs";
export const alt = "Article du blog Krealabs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OG image dynamique par article : titre, catégorie, auteur, branding.
 * Convention Next.js : remplace automatiquement l'OG de la home pour
 * les URL /blog/[slug] dans toutes les meta og:image et twitter:image.
 */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  const title = post?.title || "Article Krealabs";
  const category = post?.category || "Blog";
  const author = post?.author.name || "Krealabs";
  const date = post?.date || "";


  const accent = "#F4C21B";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#173F31",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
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


        {/* Header : wordmark + catégorie */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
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
              background: `${accent}26`,
              color: accent,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.05em",
              display: "flex",
            }}
          >
            {category}
          </div>
        </div>

        {/* Titre principal */}
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 72,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            position: "relative",
            zIndex: 1,
            maxWidth: "100%",
            display: "flex",
          }}
        >
          <span>{title}</span>
        </div>

        {/* Footer auteur + date */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            fontWeight: 700,
            position: "relative",
            zIndex: 1,
            paddingTop: 20,
            borderTop: "1px solid rgba(247,246,242,0.2)",
          }}
        >
          <span style={{ color: "rgba(247,246,242,0.85)" }}>{author}</span>
          <span style={{ color: "rgba(247,246,242,0.8)" }}>
            {date} · krealabs.fr
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: await loadFonts(),
    },
  );
}
