import { Metadata } from "next";

import "../premium-services.css";
import { ServiceHero } from "@/components/services/service-hero";
import { PhoneScroll } from "@/components/services/mobile/phone-scroll";
import { Band, MethodBand, SectionHead, StackTable } from "@/components/services/premium/kit";
import { PageCta } from "@/components/services/page-cta";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { SERVICE_MOBILE } from "@/lib/page-texts/service-mobile";
import { ServiceResources } from "@/components/services/service-resources";
import { ServiceFAQ } from "@/components/services/service-faq";
import { ServiceSchema } from "@/components/seo/service-schema";

export const metadata: Metadata = {
  title: "Application mobile à Rouen - iOS & Android en React Native",
  description:
    "Vos clients vous ont dans leur poche : une application iOS et Android pour le budget d'une seule. Développement mobile React Native par une agence web à Rouen, en Normandie.",
  alternates: { canonical: "https://krealabs.fr/services/applications-mobile" },
};

/**
 * Mobile apps. Rhythm: hero, the phone demo on Prairie, the method on
 * Bocage, the spec sheet, FAQ on Prairie, resources, closing Bocage band.
 */
export default async function ApplicationsMobilePage() {
  const t = await getPageTexts(SERVICE_MOBILE);
  return (
    <main className="kp kps">
      <ServiceSchema
        name="Développement d'application mobile"
        description="Applications iOS et Android en React Native, développées à Rouen. Une base de code, deux App Stores. Notifications push, mode offline, publication Apple/Google."
        url="https://krealabs.fr/services/applications-mobile"
        serviceType="Développement application mobile"
        priceRange="€€€"
        offers={[
          { name: "App native iOS & Android" },
          { name: "Notifications push" },
          { name: "Mode offline" },
          { name: "Publication App Store" },
          { name: "Mises à jour OTA" },
        ]}
      />
      <ServiceHero
        eyebrow={t.heroEyebrow}
        number="01"
        title={rich(t.heroTitle)}
        description={t.heroText}
        primaryCta={{ label: t.heroCta, href: "/contact" }}
        secondaryCta={{ label: t.heroSecondary, href: "/services" }}
        shape="phone"
      />

      {/* SIGNATURE: the phone, one screen per feature */}
      <PhoneScroll
        n="02"
        label={t.featuresEyebrow}
        heading={
          <h2 id="phone-title" className="kp-h2">
            {rich(t.featuresTitle)}
          </h2>
        }
        features={t.features}
      />

      <MethodBand n="03" label={t.methodEyebrow} title={rich(t.methodTitle)} text={<p>{t.methodText}</p>} steps={t.steps} />

      {/* STACK: the app's spec sheet */}
      <Band labelledBy="stack-title">
        <SectionHead n="04" label={t.stackEyebrow} id="stack-title" title={rich(t.stackTitle)} />
        <StackTable compact items={t.stack} />
      </Band>

      <ServiceFAQ number="05" tone="prairie" title={rich(t.faqTitle)} items={t.faq} />

      <ServiceResources
        number="06"
        articles={[
          { href: "/blog/prix-application-mobile-2026", kicker: "Budget", title: "Prix d'une application mobile en 2026 : le vrai budget" },
          { href: "/blog/react-native-2026-etat-des-lieux", kicker: "React Native", title: "React Native en 2026 : où on en est vraiment" },
          { href: "/blog/expo-router-production-retours", kicker: "Expo Router", title: "Expo Router en production : retours d'expérience après 12 mois" },
          { href: "/blog/notifications-push-onesignal-firebase-expo", kicker: "Notifications push", title: "Notifications push mobile : OneSignal vs Firebase vs Expo" },
        ]}
      />

      <PageCta t={t} />
    </main>
  );
}
