import { Metadata } from "next";

import { CityLanding } from "@/components/local/city-landing";
import { SectorLinks } from "@/components/local/sector-links";
import { getCity, getSectors } from "@/lib/content/local";

import "./premium-local.css";


export async function generateMetadata(): Promise<Metadata> {
  const city = await getCity("rouen");
  return {
  title: city.title,
  description: city.description,
  alternates: { canonical: `https://krealabs.fr${city.path}` },
  openGraph: {
    title: `${city.title} - Krealabs`,
    description: city.description,
    url: `https://krealabs.fr${city.path}`,
    type: "website",
  },
  };
}

// The Rouen page describes the company itself, not a second business: it
// reuses the canonical entity's @id (#organization, a ProfessionalService),
// so Google merges both into one Krealabs, tied to its Business Profile.
const rouenBranchSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://krealabs.fr/#organization",
  name: "Krealabs",
  url: "https://krealabs.fr",
  telephone: "+33781758188",
  email: "contact@krealabs.fr",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rouen",
    postalCode: "76000",
    addressRegion: "Normandie",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.4431,
    longitude: 1.0993,
  },
  areaServed: { "@type": "City", name: "Rouen" },
};

export default async function AgenceWebRouenPage() {
  const [city, sectors] = await Promise.all([getCity("rouen"), getSectors()]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rouenBranchSchema) }}
      />
      <CityLanding
        city={city}
        beforeFaq={
          <SectorLinks
            sectors={sectors}
            title="Un site pensé pour votre métier."
          />
        }
      />
    </>
  );
}
