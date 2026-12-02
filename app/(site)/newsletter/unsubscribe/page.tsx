import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InnerHero } from "../../legal/_components/inner";

export const metadata: Metadata = {
  title: "Désinscription newsletter - Krealabs",
  description: "Confirmation de désinscription de la newsletter Krealabs.",
  robots: { index: false, follow: true },
};

export default async function NewsletterUnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; email?: string }>;
}) {
  const { status, email } = await searchParams;

  const states = {
    success: {
      title: "Désinscription confirmée",
      message: email
        ? `L'adresse ${email} a été retirée de la newsletter Krealabs.`
        : "Votre désinscription est confirmée.",
      sub: "Vous ne recevrez plus aucun email de notre part. Si c'est une erreur, vous pouvez vous ré-inscrire à tout moment via le formulaire du site.",
    },
    invalid: {
      title: "Lien invalide ou expiré",
      message:
        "Le lien de désinscription est invalide. Si vous voulez tout de même vous désinscrire, écrivez-nous à contact@krealabs.fr.",
      sub: "Possibilité : le lien a déjà été utilisé, ou il a été tronqué dans votre client mail.",
    },
    error: {
      title: "Erreur côté serveur",
      message:
        "Notre serveur n'a pas pu traiter votre désinscription. Réessayez dans quelques minutes ou écrivez-nous.",
      sub: "Si ça persiste, contactez-nous directement à contact@krealabs.fr - on vous retire à la main.",
    },
  } as const;

  const state =
    status === "success"
      ? states.success
      : status === "error"
        ? states.error
        : states.invalid;

  return (
    <main className="kp min-h-screen">
      <InnerHero label="Newsletter Krealabs" title={state.title} size="md" className="!pb-[clamp(96px,10vw,176px)]">
        <div className="mt-8 max-w-[62ch] space-y-4">
          <p className="kp-body">{state.message}</p>
          <p className="kp-body">{state.sub}</p>
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <Link href="/">
              Retour à l&apos;accueil
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">Lire le blog</Link>
          </Button>
        </div>
      </InnerHero>
    </main>
  );
}
