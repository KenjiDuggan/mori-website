import type { Dictionary } from "./en";

/**
 * Canadian French copy. Machine-assisted first draft: have a professional
 * fr-CA translator review before launch (Phase 2).
 */
const fr: Dictionary = {
  meta: {
    title: "Mori Technologies — Studio de génie logiciel à Montréal",
    description:
      "Mori Technologies est un studio indépendant de génie logiciel à Montréal qui conçoit des applications Web sur mesure, des applications mobiles, des intégrations d’IA et des logiciels d’affaires.",
    pages: {
      services: {
        title: "Services",
        description:
          "Applications Web sur mesure, développement mobile, intégration de l’IA, automatisation des processus et développement de produits par Mori Technologies.",
      },
      work: {
        title: "Nos réalisations",
        description: "Études de cas et produits logiciels conçus par Mori Technologies.",
      },
      about: {
        title: "À propos",
        description: "Un studio indépendant de génie logiciel à Montréal, fondé sur le savoir-faire, la clarté et les partenariats durables.",
      },
      contact: {
        title: "Démarrer un projet",
        description: "Parlez-nous de votre projet. Nous répondons à chaque demande en deux jours ouvrables.",
      },
    },
  },

  nav: {
    services: "Services",
    work: "Réalisations",
    products: "Produits",
    about: "À propos",
    contact: "Contact",
    experience: "L’expérience Mori",
    cta: "Démarrer un projet",
    menu: "Menu",
    close: "Fermer",
    skip: "Passer au contenu",
    home: "Accueil Mori Technologies",
    language: "Langue",
    switchTo: "English",
  },

  hero: {
    eyebrow: "Studio indépendant de génie logiciel · Montréal, Canada",
    headline: "Nous concevons des logiciels qui font avancer votre entreprise.",
    description:
      "Mori Technologies est un studio indépendant de génie logiciel spécialisé en applications Web sur mesure, en développement mobile, en intégration de l’IA et en services-conseils techniques.",
    primaryCta: "Démarrer un projet",
    secondaryCta: "Voir nos réalisations",
    highlights: [
      "Des développeurs chevronnés sur chaque mandat",
      "Service bilingue, français et anglais",
      "Mandats à portée fixe ou partenariats continus",
    ],
  },

  expertise: {
    eyebrow: "Expertise technique",
    title: "De l’ingénierie chevronnée, sans la lourdeur d’une agence.",
    intro:
      "Vous travaillez directement avec les personnes qui conçoivent et codent votre logiciel. Aucun intermédiaire, aucun transfert de dossier, aucune surprise.",
    pillars: [
      {
        title: "Conçu pour durer",
        body: "Un code typé, testé et documenté que votre équipe peut s’approprier. Nous pensons à la deuxième année du produit, pas seulement au lancement.",
      },
      {
        title: "Rapide par défaut",
        body: "La performance, l’accessibilité et le référencement font partie de la définition de « terminé », pas d’une étape de fin de projet.",
      },
      {
        title: "Communication claire",
        body: "Démonstrations hebdomadaires, décisions documentées et feuille de route partagée. Vous savez toujours ce qui s’en vient et pourquoi.",
      },
      {
        title: "Technologies éprouvées",
        body: "TypeScript, React, Next.js, React Native, Node, Python, PostgreSQL et les principaux nuages. Choisies pour votre besoin, pas par habitude.",
      },
    ],
    stackLabel: "Technologies que nous utilisons",
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "Python",
      "PostgreSQL",
      "AWS",
      "Vercel",
      "API d’OpenAI et d’Anthropic",
    ],
  },

  services: {
    eyebrow: "Services",
    title: "Ce que nous concevons",
    intro: "Cinq façons de transformer des problèmes complexes en logiciels fiables.",
    learnMore: "Tous les services",
    items: [
      {
        id: "web",
        title: "Applications Web",
        problem: "Vous avez besoin d’une présence numérique professionnelle et d’une plateforme fiable.",
        summary:
          "Des applications Web rapides, accessibles et sécuritaires, du site vitrine au portail client en passant par les plateformes internes.",
        deliverables: ["Applications Next.js et React", "Portails clients et tableaux de bord", "CMS découplé et commerce en ligne", "Accessibilité (WCAG 2.2 AA)"],
      },
      {
        id: "mobile",
        title: "Applications mobiles",
        problem: "Vous avez une idée d’application mobile et il vous faut l’expertise pour la commercialiser.",
        summary:
          "Des applications iOS et Android multiplateformes de qualité native, développées et maintenues dans une seule base de code.",
        deliverables: ["React Native et Expo", "Synchronisation hors ligne", "Publication sur l’App Store et Google Play", "Notifications et analytique"],
      },
      {
        id: "automation",
        title: "Automatisation des processus",
        problem: "Votre équipe dépend de tableurs, de saisie manuelle et de tâches administratives répétitives.",
        summary:
          "Des logiciels d’affaires sur mesure qui centralisent votre information et automatisent les flux de travail qui vous ralentissent.",
        deliverables: ["Outils internes et back-offices", "Automatisation des flux et approbations", "Intégration à vos systèmes existants", "Rapports et pipelines de données"],
      },
      {
        id: "ai",
        title: "Intégration de l’IA",
        problem: "Vous détenez des données précieuses, mais peinez à en tirer des constats utiles.",
        summary:
          "Des fonctions d’IA concrètes ancrées dans vos données : recherche, synthèse, traitement de documents et assistants que votre équipe utilisera vraiment.",
        deliverables: ["Recherche dans vos documents", "Fonctions de LLM dans vos produits", "Extraction de documents et de données", "Évaluation et garde-fous"],
      },
      {
        id: "product",
        title: "Développement de produits",
        problem: "Vous devez transformer un concept embryonnaire en produit fonctionnel.",
        summary:
          "Développement de PMV de bout en bout, de la découverte et de l’architecture jusqu’au déploiement et à vos premiers utilisateurs.",
        deliverables: ["Découverte et cadrage technique", "Architecture et prototypage", "Développement et lancement du PMV", "Services-conseils et audits techniques"],
      },
    ],
  },

  work: {
    eyebrow: "Produits et études de cas",
    title: "Des logiciels que nous avons conçus",
    intro: "Les produits que nous développons et exploitons, ainsi qu’une sélection de mandats clients.",
    productsLabel: "Produits Mori",
    caseStudiesLabel: "Études de cas",
    viewAll: "Toutes nos réalisations",
    placeholderNote: "Contenu d’exemple. Produits et études de cas définitifs à venir.",
    products: [
      {
        id: "jinsei",
        name: "Jinsei",
        nameJa: "人生",
        tagline: "La vie est un arbre de compétences. Transformez tout ce que vous voulez apprendre en carte de compétences personnalisée, consignez vos pratiques et voyez votre maîtrise progresser.",
        tags: ["Web", "Apprentissage"],
        status: "Bêta privée",
        url: "https://jinsei.moritechnologies.com/",
        cta: "Découvrir Jinsei",
      },
      {
        id: "kommon",
        name: "Kommon",
        tagline: "Empruntez, partagez, connectez. Une application de prêt entre voisins où les résidents d’un même immeuble prêtent, empruntent et s’entraident.",
        tags: ["iOS", "Communauté"],
        status: "Sur iOS · Android en développement",
        nameJa: "",
        url: "https://apps.apple.com/us/app/kommon/id6767947675",
        cta: "Voir sur l’App Store",
      },
      {
        id: "odoru",
        name: "Odoru",
        nameJa: "",
        tagline: "Apprenez des mouvements de bachata et de salsa, enchaînez-les en séquences et pratiquez-les en rythme.",
        tags: ["Web", "Danse"],
        status: "Bêta publique · En anglais",
        url: "https://odoru.moritechnologies.com/app/discover",
        cta: "Essayer Odoru",
      },
    ],
    caseStudies: [
      {
        id: "logistics-portal",
        client: "Entreprise de logistique régionale",
        title: "Remplacer douze tableurs par une seule plateforme de répartition",
        summary: "Une plateforme Web qui centralise commandes, itinéraires et facturation pour une équipe d’exploitation répartie.",
        service: "Automatisation des processus",
        outcome: "Fin de la saisie manuelle dans la répartition quotidienne",
      },
      {
        id: "health-app",
        client: "Jeune pousse en santé et mieux-être",
        title: "Du prototype à l’App Store en un seul cycle",
        summary: "Une application mobile multiplateforme avec journal hors ligne, rappels et synchronisation sécurisée.",
        service: "Applications mobiles",
        outcome: "Lancée sur iOS et Android à partir d’une seule base de code",
      },
      {
        id: "knowledge-search",
        client: "Cabinet de services professionnels",
        title: "Rendre vingt ans de documents interrogeables",
        summary: "Un outil interne de recherche par IA dans les contrats et rapports, avec citations et contrôle d’accès.",
        service: "Intégration de l’IA",
        outcome: "Des recherches de plusieurs heures réduites à quelques minutes",
      },
    ],
  },

  process: {
    eyebrow: "Notre démarche",
    title: "Un processus posé et réfléchi",
    intro: "Chaque mandat suit les quatre mêmes étapes, pour que vous sachiez toujours où en sont les choses.",
    steps: [
      {
        title: "Découvrir",
        body: "Nous apprenons à connaître votre entreprise, vos utilisateurs et vos contraintes, puis nous définissons ensemble les objectifs et les critères de réussite.",
      },
      {
        title: "Concevoir",
        body: "Architecture, portée et design d’interface, livrés sous forme de plan clair avec des estimations sur lesquelles vous pouvez budgéter.",
      },
      {
        title: "Développer",
        body: "De courtes itérations avec démonstrations hebdomadaires. Vous voyez rapidement un logiciel fonctionnel et l’orientez en continu.",
      },
      {
        title: "Lancer et faire croître",
        body: "Déploiement, surveillance et transfert, suivis d’un soutien continu ou d’une feuille de route pour la suite.",
      },
    ],
  },

  engagement: {
    eyebrow: "Modes de collaboration",
    title: "Travaillez avec nous à votre façon",
    items: [
      {
        title: "Projet à portée fixe",
        body: "Un résultat, un échéancier et un prix définis. Idéal pour un PMV, une nouvelle plateforme ou un projet bien cadré.",
        bestFor: "Nouveaux produits et projets bien définis",
      },
      {
        title: "Équipe dédiée",
        body: "Des développeurs Mori intégrés à votre équipe sur une base mensuelle, selon votre carnet de produit et vos rituels.",
        bestFor: "Développement de produit continu",
      },
      {
        title: "Services-conseils techniques",
        body: "Revues d’architecture, audits de code, stratégie IA et soutien au recrutement, facturés à la journée ou à la semaine.",
        bestFor: "Décisions, audits et deuxièmes avis",
      },
    ],
    cta: "Discuter de votre projet",
  },

  experiencePromo: {
    eyebrow: "Au-delà de l’interface",
    title: "Découvrez ce que nous concevons, autrement.",
    description:
      "Entrez dans une forêt numérique interactive et découvrez comment Mori transforme des défis d’affaires complexes en logiciels soigneusement conçus.",
    cta: "Entrer dans l’expérience Mori",
    secondary: "Une vitrine technologique interactive créée par Mori Technologies.",
    imageAlt: "Un sentier forestier d’inspiration japonaise dans la brume de l’aube, aperçu de l’expérience Mori.",
  },

  about: {
    eyebrow: "À propos de Mori",
    title: "Petits par choix. Sérieux dans notre métier.",
    body: [
      "Mori signifie « forêt » en japonais. Une forêt pousse lentement, elle est faite pour durer et elle est plus forte comme ensemble connecté. C’est ainsi que nous concevons le logiciel.",
      "Nous sommes un studio indépendant établi à Montréal et nous travaillons avec des fondateurs, des entreprises en croissance et des agences au Canada et ailleurs, en français et en anglais.",
    ],
    values: [
      { title: "Savoir-faire", body: "Nous soignons les détails que personne ne remarque parce que tout fonctionne." },
      { title: "Clarté", body: "Un langage simple, des estimations honnêtes et des décisions écrites." },
      { title: "Durabilité", body: "Des logiciels et des relations qui durent bien au-delà du premier lancement." },
    ],
    cta: "En savoir plus",
  },

  partnerships: {
    eyebrow: "Partenariats d’agences",
    title: "Un partenaire technique pour les agences et les studios",
    body: "Les agences de design et de marketing font appel à nous lorsqu’un projet exige une ingénierie sérieuse. Nous travaillons sous votre marque ou à vos côtés, selon votre processus, en protégeant votre relation client.",
    points: ["Développement en marque blanche", "Capacité d’appoint en période de pointe", "Cadrage technique pour vos propositions", "Maintenance à long terme des sites livrés"],
    cta: "Devenir partenaire",
  },

  contact: {
    eyebrow: "Démarrer un projet",
    title: "Parlez-nous de ce que vous construisez.",
    intro: "Donnez-nous quelques détails et nous vous répondrons en deux jours ouvrables avec les prochaines étapes. Aucune séquence de vente, simplement une conversation.",
    emailLabel: "Vous préférez le courriel?",
    locationLabel: "Studio",
    location: "Montréal (Québec) Canada",
    form: {
      name: "Nom",
      email: "Courriel professionnel",
      company: "Entreprise (facultatif)",
      service: "De quoi avez-vous besoin?",
      servicePlaceholder: "Choisissez un service",
      serviceOther: "Autre chose",
      budget: "Budget estimé (facultatif)",
      budgetPlaceholder: "Choisissez une fourchette",
      budgets: ["Moins de 15 k$", "15 k$ – 50 k$", "50 k$ – 150 k$", "150 k$ et plus", "Je ne sais pas encore"],
      message: "Détails du projet",
      messageHint: "Objectifs, échéancier, tout ce que nous devrions savoir.",
      consent: "Mori peut utiliser ces renseignements pour répondre à votre demande. Nous ne les partageons jamais.",
      submit: "Envoyer la demande",
      sending: "Envoi en cours…",
      success: "Merci. Votre demande est en route et nous vous répondrons d’ici deux jours ouvrables.",
      error: "Une erreur s’est produite. Veuillez réessayer ou nous écrire directement.",
      required: "Obligatoire",
      invalidEmail: "Entrez une adresse courriel valide",
      tooShort: "Ajoutez un peu plus de détails (au moins 20 caractères)",
    },
  },

  footer: {
    tagline: "Enracinés dans l’ingénierie. Conçus pour la croissance.",
    description: "Studio indépendant de génie logiciel à Montréal.",
    company: "Entreprise",
    servicesHeading: "Services",
    connect: "Nous joindre",
    rights: "Tous droits réservés.",
    madeIn: "Conçu et développé à Montréal.",
    backToTop: "Retour en haut",
  },

  pages: {
    services: {
      title: "Services",
      intro:
        "Nous concevons, développons et maintenons des logiciels pour les entreprises qui ont la qualité à cœur. Chaque service peut être offert seul ou combiné dans un même mandat.",
      problemLabel: "Le défi",
      deliverablesLabel: "Ce que nous livrons",
    },
    work: {
      title: "Nos réalisations",
      intro: "Une sélection des produits que nous développons et des problèmes que nous avons résolus pour nos clients.",
    },
    about: {
      title: "À propos de Mori",
      intro: "Un studio indépendant pour les entreprises qui veulent une ingénierie chevronnée et un partenaire à long terme.",
      valuesTitle: "Nos valeurs",
    },
    contact: {
      title: "Démarrer un projet",
    },
    notFound: {
      title: "Ce sentier ne mène nulle part.",
      body: "La page que vous cherchez n’existe pas ou a été déplacée.",
      cta: "Retour à l’accueil",
    },
  },
};

export default fr;
