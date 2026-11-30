import { renderPageOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-renderers";

export const runtime = "nodejs";
export const alt = "Krealabs - Agence web à Rouen";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/**
 * OG image for the home page and every page without its own: the shared
 * Pièces layout (bocage, lin, colza) from lib/og-renderers.
 */
export default async function Image() {
  return renderPageOg({
    badge: "Agence web à Rouen",
    lines: ["Vous gardez la main,", "on s’occupe du reste."],
    subtitle: "Sites, applications mobiles et logiciels sur mesure",
    path: "",
  });
}
