import { Building2, Code2, Smartphone, Search } from "lucide-react";

import { LocalFaq, LocalHeading, LocalHero, LocalIndex, LocalList, LocalRows, SectionLabel } from "@/components/local/premium";
import { getCities } from "@/lib/content/local";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { ServiceCta } from "@/components/services/service-cta";
import type { CityData } from "@/lib/cities";
import type { CityWithFaq } from "@/lib/content/local";

/**
 * Template réutilisable pour les landing pages locales "Agence web à [Ville]".
 * Toutes les mentions de ville passent par les champs CityData → 0 duplicate
 * content perçu par Google si les CityData diffèrent suffisamment (intro,
 * secteurs, landmarks, cityReason).
 */
export async function CityLanding({ city, beforeFaq }: { city: CityWithFaq; beforeFaq?: React.ReactNode }) {
  const others = Object.values(await getCities())
    .filter((c) => c.slug !== city.slug)
    .sort((a, b) => a.distanceFromRouen - b.distanceFromRouen);
  const baseUrl = "https://krealabs.fr";
  const REASONS = buildReasons(city);
  const LOCAL_SERVICES = buildServices(city);
  const faq = city.faq;

  // Service (pas LocalBusiness) : Krealabs est basé à Rouen et DESSERT cette
  // ville. areaServed = la ville, provider = l'org canonique via @id.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}${city.path}#service`,
    name: `Agence web ${city.cityArticle}`,
    serviceType: "Création de site internet, application mobile, SEO",
    url: `${baseUrl}${city.path}`,
    provider: { "@id": `${baseUrl}/#organization` },
    areaServed: { "@type": "City", name: city.name },
  };

  // FAQPage : uniquement si la ville a une FAQ. Le contenu du schema doit
  // correspondre au contenu visible (section FAQ ci-dessous) - policy Google.
  const faqSchema =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${baseUrl}${city.path}#faq`,
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <main className="kp kpl">
      <BreadcrumbSchema
        items={[
          { name: "Accueil", url: baseUrl },
          { name: `Agence web ${city.cityArticle}`, url: `${baseUrl}${city.path}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* HERO: title, one sentence, two buttons; the town's references underneath */}
      <LocalHero
        label={`${city.name} ${city.postalCode} · ${city.department}`}
        title={<>Agence web {city.cityArticle}, au service de la {city.region}.</>}
        text={city.heroIntro}
        primary={{ label: "Parler de mon projet", href: "/contact" }}
        secondary={{ label: "Rencontrer l’équipe", href: "/equipe" }}
        piece="quarter"
        after={
          city.landmarks.length > 0 ? (
            <div className="kp-wrap mt-[clamp(56px,7vw,112px)]">
              <div className="flex flex-col gap-3 border-t border-[var(--border-strong)] pt-6 md:flex-row md:items-baseline md:gap-12">
                <p className="kp-label shrink-0">Repères</p>
                <ul className="kpl-landmarks kp-caption" aria-label={`Repères ${city.cityPossessive}`}>
                  {city.landmarks.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null
        }
      />

      {/* WHY LOCAL */}
      <section className="kp-section !pt-[clamp(72px,8vw,140px)]" aria-labelledby="kpl-why-title">
        <div className="kp-wrap">
          <LocalHeading n="01" label="Proximité" id="kpl-why-title" title="Pourquoi une agence locale ?">
            <p className="kp-body mt-8 max-w-[62ch]">{city.cityReason}</p>
          </LocalHeading>
          <LocalList items={REASONS} />
        </div>
      </section>

      {/* SERVICES: a Bocage band */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="kpl-services-title">
        <div className="kp-wrap">
          <LocalHeading n="02" label={`Nos services ${city.cityArticle}`} id="kpl-services-title" title="Ce que nous construisons pour vous." />
          <LocalRows items={LOCAL_SERVICES} />
        </div>
      </section>

      {/* SECTORS + PRACTICAL */}
      <section className="kp-prairie kp-section" aria-labelledby="kpl-sectors-title">
        <div className="kp-wrap kp-grid gap-y-16">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel n="03">Secteurs</SectionLabel>
            <h2 id="kpl-sectors-title" className="kp-h2 mt-8">
              Des entreprises {city.adjectivePlural} de tous secteurs.
            </h2>
            <ul className="mt-[clamp(40px,4vw,64px)] grid gap-x-8 border-t border-[var(--kl-encre)] sm:grid-cols-2" data-scroll data-reveal="stagger">
              {city.topSectors.map((sector, i) => (
                <li key={sector} className="flex items-baseline gap-4 border-b border-[var(--kl-encre)] py-4">
                  <span aria-hidden className="kp-label kp-muted w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="kp-h3 !text-[clamp(20px,1.6vw,24px)]">{sector}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-labelledby="kpl-practical-title">
            <p id="kpl-practical-title" className="kp-label">En pratique</p>
            <dl className="mt-8 border-t border-[var(--kl-encre)]">
              <div className="border-b border-[var(--kl-encre)] py-5">
                <dt className="kp-label kp-muted">Localisation</dt>
                <dd className="kp-body mt-2 font-semibold">
                  {city.name} {city.postalCode} · {city.metropole}
                </dd>
              </div>
              <div className="border-b border-[var(--kl-encre)] py-5">
                <dt className="kp-label kp-muted">Rendez-vous</dt>
                <dd className="kp-body mt-2 font-semibold">{city.distanceFromRouen === 0 ? "À Rouen, en visio ou chez vous" : `${city.cityArticle.replace(/^à /, "À ").replace(/^au /, "Au ")}, en visio ou à Rouen`}</dd>
              </div>
              <div className="border-b border-[var(--kl-encre)] py-5">
                <dt className="kp-label kp-muted">Réponse</dt>
                <dd className="kp-body mt-2 font-semibold">Sous 24h ouvrées</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {beforeFaq}

      {/* FAQ LOCALE */}
      {faq.length > 0 && (
        <section className="kp-section" aria-labelledby="kpl-faq-title">
          <div className="kp-wrap">
            <LocalHeading n="04" label="Questions fréquentes" id="kpl-faq-title" title={`Une agence web ${city.cityArticle}, en pratique.`} />
            <div className="kp-grid">
              <div className="col-span-12 lg:col-span-9 lg:col-start-4">
                <LocalFaq items={faq} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* THE OTHER TOWNS WE SERVE (formerly on the map) */}
      <section className="kp-section !pt-0" aria-labelledby="kpl-towns-label">
        <div className="kp-wrap">
          <div className="flex flex-col gap-3 border-t border-[var(--border-strong)] pt-6 md:flex-row md:items-baseline md:justify-between">
            <p id="kpl-towns-label" className="kp-label">Les villes que nous accompagnons</p>
            <p className="kp-caption kp-muted">
              {city.geo.lat.toFixed(4)}° N · {Math.abs(city.geo.lng).toFixed(4)}° {city.geo.lng < 0 ? "O" : "E"} · {city.distanceFromRouen === 0 ? "Notre base" : `${city.distanceFromRouen} km de Rouen`}
            </p>
          </div>
          <div className="mt-8">
            <LocalIndex
              items={others.map((c) => ({
                href: c.path,
                name: c.slug === "rouen" ? "Rouen · notre base" : c.name.replace("-en-Cotentin", ""),
                meta: c.distanceFromRouen === 0 ? undefined : `${c.distanceFromRouen} km de Rouen`,
              }))}
            />
          </div>
        </div>
      </section>

      <ServiceCta
        title="Démarrons votre projet local."
        description={`Vous êtes basés ${city.cityArticle} ou en ${city.region} ? Premier rendez-vous offert pour discuter de votre projet - en présentiel ou en visio, comme vous préférez.`}
        primaryLabel="Prendre rendez-vous"
      />
    </main>
  );
}

function buildReasons(city: CityData) {
  return [
    {
      title: "Une équipe joignable",
      description:
        "Vous parlez directement à ceux qui codent votre projet. Pas de service commercial, pas de chef de projet intermédiaire.",
    },
    {
      title: `Une compréhension du marché ${city.adjective}`,
      description: `Nous connaissons les enjeux des entreprises ${city.adjectivePlural} et normandes. Cela se ressent dans nos recommandations stratégiques.`,
    },
    {
      title: "Des rendez-vous en présentiel possibles",
      description: `Pour les projets stratégiques, nous nous déplaçons ${city.cityArticle} et en ${city.region}. Présentiel, visio, asynchrone : à vous de choisir.`,
    },
    {
      title: "Un SEO local optimisé",
      description: `Schema LocalBusiness, fiche Google Business, citations locales sur les annuaires ${city.adjectivePlural} - votre visibilité ${city.cityArticle} et en ${city.region} est notre métier.`,
    },
  ];
}

function buildServices(city: CityData) {
  return [
    {
      icon: Building2,
      title: `Sites WordPress sur mesure ${city.cityArticle}`,
      description: `Notre spécialité : sites WordPress, WooCommerce, thèmes custom, refonte. La majorité de nos clients ${city.adjectivePlural} sont sur WordPress.`,
      href: "/services/wordpress",
    },
    {
      icon: Code2,
      title: `Logiciel sur mesure ${city.cityArticle}`,
      description:
        "Logiciel métier, portail client, plateforme SaaS : un outil construit pour votre façon de travailler. Nous éditons aussi nos propres logiciels.",
      href: "/services/logiciel-sur-mesure",
    },
    {
      icon: Smartphone,
      title: "Développement d'application mobile",
      description: `Apps iOS et Android en React Native, une base de code, deux App Stores. Idéal pour les startups ${city.adjectivePlural}.`,
      href: "/services/applications-mobile",
    },
    {
      icon: Search,
      title: `SEO local & référencement ${city.name}`,
      description: `Audit, optimisation Core Web Vitals, fiche Google Business, SEO WordPress / général. Pour ressortir devant la concurrence ${city.adjective}.`,
      href: "/services/performance-seo",
    },
  ];
}
