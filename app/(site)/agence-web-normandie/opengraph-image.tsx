import { renderPageOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-renderers";

export const runtime = "nodejs";
export const alt = "Krealabs, agence web en Normandie";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderPageOg({
    badge: "Normandie",
    lines: ["L’agence web des", "entreprises normandes."],
    subtitle: "Sites, applications et logiciels, depuis Rouen",
    path: "/agence-web-normandie",
  });
}
