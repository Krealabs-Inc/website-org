import { ctaFields, definePage } from "./define";

export const NORMANDY = definePage({
  slug: "agence-web-normandie",
  label: "Agence web Normandie",
  fields: {
    heroEyebrow: { label: "Hero · surtitre", default: "Agence web · Normandie" },
    heroTitle: { label: "Hero · titre", default: "L’agence web des\n*entreprises normandes*.", long: true },
    heroText: { label: "Hero · texte", long: true, default: "Basés à Rouen, nous créons des sites internet, des applications mobiles et des logiciels sur mesure pour les entreprises de Seine-Maritime, de l’Eure, du Calvados, de la Manche et de l’Orne. Une équipe joignable, qui se déplace, et un premier retour sous 24 heures ouvrées." },
    citiesEyebrow: { label: "Villes · surtitre", default: "Près de chez vous" },
    citiesTitle: { label: "Villes · titre", default: "De Rouen à Cherbourg, *une seule équipe*." },
    citiesText: { label: "Villes · texte", long: true, default: "Chaque page présente ce que nous faisons pour les entreprises de la ville et de ses environs." },
    servicesEyebrow: { label: "Services · surtitre", default: "Ce que nous faisons" },
    servicesTitle: { label: "Services · titre", default: "Du site vitrine au *logiciel métier*." },
    services: {
      label: "Services (liens)",
      list: { title: { label: "Titre" }, description: { label: "Texte", long: true }, href: { label: "Lien (adresse)" } },
      default: [
        { title: "Création de site internet", description: "Sites vitrines et boutiques WordPress que vous modifiez vous-même.", href: "/services/wordpress" },
        { title: "Développement web sur mesure", description: "Espaces clients, plateformes et outils en ligne construits pour votre activité.", href: "/services/developpement-web" },
        { title: "Logiciel sur mesure", description: "Logiciel métier, SaaS, automatisations : nous sommes aussi éditeurs de nos propres logiciels.", href: "/services/logiciel-sur-mesure" },
        { title: "Application mobile", description: "Une application iOS et Android à partir d’une seule base de code React Native.", href: "/services/applications-mobile" },
        { title: "Design UI/UX", description: "Des écrans clairs et des parcours qui mènent au contact.", href: "/services/design-uiux" },
        { title: "Référencement et performance", description: "Être trouvé sur Google par les clients de votre secteur, en Normandie.", href: "/services/performance-seo" },
      ],
    },
    projectsEyebrow: { label: "Réalisations · surtitre", default: "Réalisations" },
    projectsTitle: { label: "Réalisations · titre", default: "Des projets *normands*, en ligne." },
    faqTitle: { label: "FAQ · titre", default: "Vos questions sur notre agence *en Normandie*." },
    faq: {
      label: "FAQ",
      list: { question: { label: "Question" }, answer: { label: "Réponse", long: true } },
      default: [
        { question: "Où se trouve votre agence en Normandie ?", answer: "Krealabs est basée à Rouen, en Seine-Maritime. Nous travaillons avec des entreprises de toute la Normandie : Le Havre, Caen, Évreux, Dieppe, Fécamp, Bayeux, Granville, Cherbourg-en-Cotentin et leurs environs." },
        { question: "Pouvez-vous vous déplacer dans mon entreprise ?", answer: "Oui. Les rendez-vous se font chez vous, à Rouen ou en visio, selon ce qui vous arrange. Les échanges suivants se font souvent en visio, avec des démonstrations régulières." },
        { question: "Que fait une agence web ?", answer: "Une agence web conçoit et développe des sites internet, des applications et des logiciels, puis les fait vivre : hébergement, maintenance, référencement. Chez Krealabs, la même équipe s’occupe du design, du développement et du suivi." },
        { question: "Pourquoi choisir une agence web normande plutôt qu’une agence parisienne ?", answer: "Une équipe proche connaît le tissu économique local, se déplace facilement et reste joignable directement. Pour le référencement local, elle sait aussi sur quelles recherches vos clients normands vous trouvent." },
        { question: "Quel est le délai pour un premier retour ?", answer: "Nous répondons à chaque demande sous 24 heures ouvrées, avec un avis honnête sur la faisabilité, y compris si nous ne sommes pas la bonne équipe pour votre projet." },
      ],
    },
    ...ctaFields("Un projet en *Normandie* ?"),
  },
});
