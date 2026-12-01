import { definePage } from "./define";

export const RECRUITMENT = definePage({
  slug: "recrutement",
  label: "Recrutement",
  fields: {
    eyebrow: { label: "Hero · surtitre", default: "Recrutement · Rouen" },
    title: { label: "Hero · titre", default: "Nous ne recrutons pas, *pour le moment*." },
    intro: { label: "Hero · texte", default: "L’équipe est au complet. Aucun poste n’est ouvert, et nous ne cherchons pas non plus de freelances ni de partenaires. Merci de ne pas nous envoyer de candidature spontanée : nous ne pourrons pas y donner suite.", long: true },
    cta: { label: "Hero · bouton principal (vers /contact)", default: "Vous avez un projet ? Parlons-en" },
    secondary: { label: "Hero · bouton secondaire (vers /equipe)", default: "Voir l’équipe" },
    pointsIntro: { label: "Points · phrase d’introduction", default: "Pour gagner du temps de part et d’autre :" },
    points: { label: "Points", list: { title: { label: "Titre" }, description: { label: "Texte", long: true } }, default: [{"title": "Pas de poste salarié", "description": "Ni CDI, ni CDD, ni stage, ni alternance en ce moment. Les candidatures spontanées ne reçoivent pas de réponse."}, {"title": "Pas d’association avec des freelances", "description": "Nous ne cherchons ni renfort ponctuel, ni sous-traitance, ni partenariat en marque blanche. Les projets sont réalisés par l’équipe présentée sur ce site."}, {"title": "Si cela change, ce sera écrit ici", "description": "Une offre sera publiée sur cette page, avec le profil recherché et la façon de candidater. Inutile d’écrire en attendant."}] },
    applyEyebrow: { label: "Bas de page · surtitre", default: "Vous êtes une entreprise ?" },
    applyTitle: { label: "Bas de page · titre", default: "Vous avez *un projet* web ou mobile ?" },
    applyText1: { label: "Bas de page · texte (1)", default: "C’est la raison d’être de ce site. Décrivez votre besoin : nous revenons vers vous sous 24 heures ouvrées.", long: true },
    applyText2: { label: "Bas de page · texte (2)", default: "Vous voulez d’abord voir à quoi ressemblerait votre site ? KreaStudio génère une première maquette à partir de votre description, gratuitement.", long: true },
    applyCta: { label: "Bas de page · bouton principal (vers /contact)", default: "Parler de mon projet" },
    applySecondary: { label: "Bas de page · bouton secondaire (vers /studio)", default: "Créer ma maquette gratuite" },
  },
});
