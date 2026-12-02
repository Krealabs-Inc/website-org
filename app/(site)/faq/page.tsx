import { Metadata } from "next";
import { FAQSchema } from "@/components/seo/faq-schema";
import { rich } from "@/components/ui/rich";
import { getPageTexts } from "@/lib/content/pages";
import { FAQ_PAGE } from "@/lib/page-texts/faq-page";
import { PageCta } from "@/components/services/page-cta";
import { FaqSearch } from "@/components/faq/faq-search";
import { getFaqGroups } from "@/lib/content/faq";
import { EM_PLAIN, InnerHero } from "../legal/_components/inner";

export const metadata: Metadata = {
  title: "FAQ - Questions fréquentes",
  description:
    "Réponses aux questions fréquentes sur nos services de développement web et mobile à Rouen. Délais, technologies, méthode, maintenance, SEO.",
  alternates: { canonical: "https://krealabs.fr/faq" },
  openGraph: {
    title: "FAQ - Questions fréquentes - Krealabs",
    description:
      "Réponses aux questions fréquentes sur nos services de développement web et mobile à Rouen. Délais, technologies, méthode, maintenance, SEO.",
    url: "https://krealabs.fr/faq",
    type: "website",
  },
};


export default async function FaqPage() {
  const groups = await getFaqGroups();
  const t = await getPageTexts(FAQ_PAGE);
  const allItems = groups.flatMap((g) => g.items);

  return (
    <main className="kp">
      <FAQSchema items={allItems} speakable />

      <InnerHero label={t.eyebrow} title={rich(t.title, EM_PLAIN)} className="!pb-[clamp(40px,4vw,64px)]" />

      <section className="pb-[clamp(96px,10vw,176px)]" aria-label="Questions et réponses">
        <FaqSearch groups={groups} />
      </section>

      <PageCta t={t} />
    </main>
  );
}
