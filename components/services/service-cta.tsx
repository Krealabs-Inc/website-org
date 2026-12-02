import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { STUDIO_URL } from "@/lib/studio";

interface ServiceCtaProps {
  /** Titre avec balises <em> autorisées */
  title: React.ReactNode;
  description?: string;
  primaryLabel?: string;
  eyebrow?: string;
  secondaryLabel?: string | null;
}

const EMAIL = "contact@krealabs.fr";

/**
 * Closing call to action of the inner pages, in the home page's language:
 * a full-width Bocage band, a large title, the e-mail address in large type,
 * the buttons, and the free mockup as a quieter way in.
 */
export function ServiceCta({
  title,
  description = "Le premier échange est gratuit et sans engagement. Décrivez votre projet, on vous répond sous 24h.",
  primaryLabel = "Parler de mon projet",
  eyebrow = "Votre projet",
  secondaryLabel = "Voir ce qu’on peut faire pour vous",
}: ServiceCtaProps) {
  return (
    <section id="parlons-projet" className="kp-bocage kl-expressif kp-section" aria-labelledby="parlons-projet-title">
      <div className="kp-wrap kp-grid items-end gap-y-12" data-scroll data-reveal="stagger">
        <div className="col-span-12 lg:col-span-8">
          <p className="kp-label">{eyebrow}</p>
          <h2 id="parlons-projet-title" className="kp-h1 mt-8 !text-[clamp(48px,6.4vw,104px)]">
            {title}
          </h2>
          <p className="kp-body mt-8 max-w-[56ch]">{description}</p>
          <a href={`mailto:${EMAIL}`} className="kp-cta-mail mt-10 inline-block !text-[clamp(26px,3.4vw,56px)]">
            {EMAIL}
          </a>
        </div>
        <div className="col-span-12 flex flex-col gap-3 lg:col-span-4">
          <Button size="lg" asChild className="w-full whitespace-normal text-center">
            <Link href="/contact">
              {primaryLabel}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          {secondaryLabel && (
            <Button size="lg" variant="outline" asChild className="w-full whitespace-normal text-center">
              <Link href="/services">{secondaryLabel}</Link>
            </Button>
          )}
          <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="kp-link kp-caption mt-3">
            Ou voyez d’abord une maquette gratuite de votre site
            <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
