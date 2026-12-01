import { ctaFields, definePage } from "./define";

export const SERVICE_SOFTWARE = definePage({
  slug: "service-logiciel",
  label: "Service · Logiciel sur mesure",
  fields: {
    heroEyebrow: { label: "Hero · surtitre", default: "Éditeur de logiciels · Rouen, Normandie" },
    heroTitle: { label: "Hero · titre", default: "Un logiciel taillé\npour *votre métier*.", long: true },
    heroText: { label: "Hero · texte", long: true, default: "Krealabs conçoit, développe et maintient des logiciels sur mesure pour les entreprises de Rouen et de Normandie : outil métier, portail client, plateforme SaaS. Nous éditons aussi nos propres logiciels, que nous faisons vivre en production." },
    heroCta: { label: "Hero · bouton principal", default: "Parler de mon logiciel" },
    heroSecondary: { label: "Hero · bouton secondaire", default: "Voir nos logiciels" },
    productsEyebrow: { label: "Nos logiciels · surtitre", default: "Nos logiciels" },
    productsTitle: { label: "Nos logiciels · titre", default: "Éditeur, *pas seulement prestataire*." },
    productsText: { label: "Nos logiciels · texte", long: true, default: "Nous développons et exploitons nos propres produits. Les mêmes méthodes servent vos projets : ce que nous livrons, nous savons le faire vivre après la mise en ligne." },
    products: {
      label: "Nos logiciels (cartes)",
      list: { name: { label: "Nom" }, kicker: { label: "Catégorie" }, description: { label: "Texte", long: true }, href: { label: "Lien (adresse)" } },
      default: [
        { name: "KreaStudio", kicker: "Maquettes de sites générées par IA", description: "Un porteur de projet décrit son site, reçoit une première maquette en quelques minutes, puis échange avec notre équipe jusqu’au devis.", href: "/studio" },
        { name: "KréIA", kicker: "IA locale pour cabinets", description: "Un assistant IA installé sur le serveur d’un cabinet d’avocats ou d’expertise comptable : les dossiers ne quittent pas ses murs.", href: "https://kreia.krealabs.fr" },
        { name: "Ardoise", kicker: "Facturation · en développement", description: "Notre application de facturation pour indépendants, conçue et développée en interne, sur ordinateur comme sur mobile.", href: "/clients" },
      ],
    },
    featuresEyebrow: { label: "Prestations · surtitre", default: "Ce que nous développons" },
    featuresTitle: { label: "Prestations · titre", default: "Du logiciel interne à la *plateforme SaaS*." },
    featuresText: { label: "Prestations · texte", long: true, default: "Un logiciel sur mesure part de votre façon de travailler, pas d’un catalogue de fonctions. Voici ce que nous construisons le plus souvent pour les PME normandes." },
    features: {
      label: "Prestations (tuiles)",
      list: { title: { label: "Titre" }, description: { label: "Texte", long: true } },
      default: [
        { title: "Logiciel métier", description: "Planning, devis, suivi de chantier, gestion de stock : vos règles de travail dans un seul outil, à la place des tableurs partagés et des ressaisies." },
        { title: "Portail et extranet client", description: "Vos clients suivent leurs commandes, retrouvent leurs documents et vous écrivent depuis un espace sécurisé." },
        { title: "Plateforme SaaS", description: "Vous lancez votre propre logiciel par abonnement : comptes, paiement en ligne, tableau de bord et administration." },
        { title: "Automatisations et connexions", description: "Votre logiciel échange avec vos outils (comptabilité, CRM, e-mail, paiement) par API, sans copier-coller." },
        { title: "IA intégrée", description: "Rédaction, recherche dans vos documents, tri des demandes : l’IA là où elle fait gagner du temps, hébergée chez vous si vos données l’exigent." },
        { title: "Reprise et modernisation", description: "Un ancien logiciel ou une base Access devenue fragile : nous reprenons les données et reconstruisons l’outil sur des bases saines." },
      ],
    },
    methodTitle: { label: "Méthode · titre", default: "Un logiciel livré *par étapes*." },
    methodText: { label: "Méthode · texte", long: true, default: "Vous utilisez une première version tôt, puis le logiciel s’enrichit à partir des retours de vos équipes." },
    steps: {
      label: "Méthode · étapes",
      list: { title: { label: "Titre" }, description: { label: "Texte", long: true } },
      default: [
        { title: "Cadrage", description: "Un atelier avec les personnes qui utiliseront l’outil, pour comprendre le métier et ses exceptions. Un cahier des charges court en sortie." },
        { title: "Maquette", description: "Les écrans principaux en maquette cliquable : vous validez les parcours avant la première ligne de code." },
        { title: "Développement par étapes", description: "Des démonstrations régulières et une première version utilisable rapidement, puis les fonctions suivantes, une à une." },
        { title: "Mise en service et suivi", description: "Reprise des données, prise en main par vos équipes, hébergement, sauvegardes et évolutions." },
      ],
    },
    projectsEyebrow: { label: "Réalisations · surtitre", default: "Réalisations" },
    projectsTitle: { label: "Réalisations · titre", default: "Plateformes et logiciels\n*déjà en ligne*.", long: true },
    faqTitle: { label: "FAQ · titre", default: "Vos questions sur le *logiciel sur mesure*." },
    faq: {
      label: "FAQ",
      list: { question: { label: "Question" }, answer: { label: "Réponse", long: true } },
      default: [
        { question: "Qu’est-ce qu’un éditeur de logiciels sur mesure ?", answer: "Un éditeur conçoit, développe et maintient des logiciels. Sur mesure signifie que le logiciel est construit pour votre entreprise, à partir de vos process, au lieu d’adapter votre organisation à un logiciel du marché. Krealabs fait les deux : nous éditons nos propres produits et développons des logiciels pour nos clients." },
        { question: "Logiciel sur mesure ou logiciel du marché ?", answer: "Un logiciel du marché suffit quand votre besoin est standard. Le sur mesure se justifie quand vos équipes contournent l’outil avec des tableurs, quand vous payez des licences pour des fonctions inutilisées, ou quand votre façon de travailler fait votre différence. Nous vous le disons franchement si un outil existant vous suffit." },
        { question: "Combien coûte un logiciel sur mesure ?", answer: "Le prix dépend du nombre d’écrans, des règles métier et des connexions avec vos outils. Nous commençons souvent par une première version limitée à l’essentiel, puis le logiciel évolue. Le calculateur de devis du site donne une première fourchette ; le devis détaillé est gratuit." },
        { question: "À qui appartient le logiciel ?", answer: "À vous. Le code source, les données et les accès vous sont remis. Vous pouvez faire évoluer le logiciel avec nous ou avec une autre équipe." },
        { question: "Qui maintient le logiciel après la livraison ?", answer: "Nous pouvons l’héberger, le surveiller, le sauvegarder et le faire évoluer dans le cadre d’un contrat de maintenance. Vous restez libre de reprendre la main à tout moment." },
        { question: "Travaillez-vous uniquement à Rouen ?", answer: "Nous sommes basés à Rouen et travaillons avec des entreprises de toute la Normandie : Le Havre, Caen, Évreux, Dieppe, et au-delà. Les ateliers se font à Rouen, chez vous ou en visio." },
      ],
    },
    ...ctaFields("Et si votre logiciel *travaillait pour vous* ?"),
  },
});
