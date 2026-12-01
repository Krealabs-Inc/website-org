import { renderPageOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-renderers";

export const runtime = "nodejs";
export const alt = "Logiciel sur mesure - Krealabs, éditeur de logiciels à Rouen";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderPageOg({
    badge: "Service",
    lines: ["Un logiciel taillé", "pour votre métier."],
    subtitle: "Éditeur de logiciels à Rouen, Normandie",
    path: "/services/logiciel-sur-mesure",
  });
}
