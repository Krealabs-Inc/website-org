import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ConversationForm } from "@/components/contact/conversation-form";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { CONTACT } from "@/lib/page-texts/contact";
import { EM_PLAIN, SectionLabel } from "../legal/_components/inner";

/**
 * Contact: the title, then the conversation (the form) on 7 columns with the
 * direct lines beside it; what happens next on a full-width Bocage band.
 */
export default async function ContactPage() {
  const t = await getPageTexts(CONTACT);
  return (
    <main className="kp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": "https://krealabs.fr/contact#page",
            url: "https://krealabs.fr/contact",
            name: "Contacter Krealabs, agence web à Rouen",
            inLanguage: "fr-FR",
            isPartOf: { "@id": "https://krealabs.fr/#website" },
            about: { "@id": "https://krealabs.fr/#organization" },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Accueil", item: "https://krealabs.fr" },
                { "@type": "ListItem", position: 2, name: "Contact", item: "https://krealabs.fr/contact" },
              ],
            },
          }),
        }}
      />
      <section className="ki-hero !pb-[clamp(48px,5vw,80px)]">
        <div className="kp-wrap kp-grid gap-y-8">
          <div className="col-span-12 lg:col-span-9 kp-rise">
            <SectionLabel n="01">{t.eyebrow}</SectionLabel>
            <h1 className="kp-h1 ki-title mt-8">{rich(t.title, EM_PLAIN)}</h1>
            <p className="kp-body mt-8 max-w-[56ch]">{t.intro}</p>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(96px,10vw,160px)]" aria-label="Votre demande">
        <div className="kp-wrap kp-grid gap-y-20">
          {/* The conversation */}
          <div className="col-span-12 lg:col-span-7">
            <ConversationForm />
          </div>

          {/* Direct lines */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <SectionLabel n="02">{t.directLabel}</SectionLabel>
              <ul className="ki-direct mt-8">
                <li>
                  <a href="mailto:contact@krealabs.fr">contact@krealabs.fr</a>
                </li>
                <li>
                  <a href="tel:+33781758188">07 81 75 81 88</a>
                  <p className="kp-caption kp-muted">lun–ven, 9h–18h</p>
                </li>
                <li>
                  <a href="https://www.google.com/search?kgmid=/g/11vxv18qcr" target="_blank" rel="noopener noreferrer">
                    Rouen, Normandie
                  </a>
                  <p className="kp-caption kp-muted">France entière</p>
                </li>
              </ul>
              <p className="kp-caption mt-6">
                Candidature ou proposition de collaboration freelance ? Nous ne recrutons pas pour le moment,{" "}
                <Link href="/recrutement" className="underline underline-offset-4">
                  tout est expliqué ici
                </Link>
                .
              </p>
              <ul className="ki-inline mt-10">
                {t.promises.map((p) => (
                  <li key={p.label}>{p.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="kp-bocage kl-expressif kp-section" aria-labelledby="contact-next-title">
        <div className="kp-wrap">
          <div className="kp-grid gap-y-10" data-scroll data-reveal="up">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel n="03">Contact</SectionLabel>
              <h2 id="contact-next-title" className="kp-h2 mt-8">
                {t.nextLabel}
              </h2>
            </div>
          </div>
          <ol className="kp-grid mt-[clamp(56px,6vw,104px)] gap-y-10" data-scroll data-reveal="stagger">
            {t.next.map((n, i) => (
              <li key={n.title} className="col-span-12 border-t border-[rgba(247,246,242,0.3)] pt-6 md:col-span-4">
                <p className="kp-label">{String(i + 1).padStart(2, "0")}</p>
                <p className="kp-h3 mt-6">{n.title}</p>
                <p className="kp-body mt-3">{n.text}</p>
              </li>
            ))}
          </ol>

          <Link href="/studio" className="ki-row mt-[clamp(64px,7vw,120px)] border-t">
            <span className="kp-label self-start pt-[0.6em]">04</span>
            <span>
              <span className="kp-label block">{t.studioLabel}</span>
              <span className="ki-row-name ki-row-name--sm mt-4 block">{t.studioTitle}</span>
              <span className="kp-body mt-3 block max-w-[56ch]">{t.studioText}</span>
            </span>
            <ArrowRight className="size-7" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
