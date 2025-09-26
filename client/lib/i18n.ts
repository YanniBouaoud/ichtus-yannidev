import { privateDecrypt } from "crypto";
import { title } from "process";
import { contain } from "three/src/extras/TextureUtils.js";

export type Language = "fr" | "en" | "mg" | "pt-br";

export interface Translation {
  [key: string]: string | Translation;
}

export interface Translations {
  [key: string]: Translation;
}

const translations: Translations = {
  fr: {
    common: {
      loading: "Chargement...",
      error: "Erreur",
      close: "Fermer",
      open: "Ouvrir",
      menu: "Menu",
      language: "Langue",
      seemore: "Voir plus",
    },
    nav: {
      home: "Accueil",
      services: "Services",
      portfolio: "Réalisations",
      team: "Équipe",
      blog: "Blog",
      contact: "Contact",
      startProject: "Commencer un projet",
    },
    hero: {
      badge: "Innovation Technologique",
      title: "Développons vos",
      titleHighlight: "projets digitaux",
      titleEnd: "d'exception",
      subtitle:
        "Ichtus IT accompagne votre transformation digitale avec des solutions web et mobile modernes, performantes et évolutives.",
      cta: "Démarrer votre projet",
      portfolio: "Voir nos réalisations",
      stats: {
        clients: "Clients satisfaits",
        projects: "Projets réalisés",
        experience: "Années d'expérience",
        support: "Support réactif",
      },
    },
    services: {
      badge: "Nos Services",
      title: "Solutions",
      titleHighlight: "techniques",
      titleEnd: "sur mesure",
      subtitle:
        "De l'idée à la mise en production, nous vous accompagnons avec notre expertise technique et notre approche agile pour créer des solutions digitales performantes.",
      featuresIncluded: "Fonctionnalités incluses",
      technologies: "Technologies",
      getQuote: "Demander un devis",
      processBadge: "Notre Processus",
      processTitle: "Comment nous",
      processTitleHighlight: "travaillons",
      testimonialsBadge: "Témoignages Clients",
      testimonialsTitle: "Ce que disent",
      testimonialsTitleHighlight: "nos clients",
      ctaTitle: "Prêt à lancer",
      ctaTitleHighlight: "votre projet",
      ctaSubtitle:
        "Discutons de vos besoins et trouvons ensemble la solution parfaite pour votre entreprise.",
      webDev: {
        title: "Développement Web",
        description:
          "Applications web modernes et performantes avec les dernières technologies",
        features: [
          "Progressive Web Apps",
          "SPA & SSR",
          "API REST & GraphQL",
          "Optimisation SEO",
        ],
      },
      mobile: {
        title: "Applications Mobiles",
        description: "Apps natives et cross-platform pour iOS et Android",
        features: [
          "React Native",
          "Flutter",
          "Native iOS/Android",
          "Publication stores",
        ],
      },
      testing: {
        title: "Tests Automatisés",
        description:
          "Garantir la qualité avec des tests complets et automatisés",
        features: [
          "Tests unitaires",
          "Tests E2E",
          "CI/CD Integration",
          "Quality Assurance",
        ],
      },
      design: {
        title: "Design & UX/UI",
        description:
          "Expériences utilisateur exceptionnelles et designs modernes",
        features: [
          "Design System",
          "Prototypage",
          "User Research",
          "Interface Design",
        ],
      },
      mvp: {
        title: "MVP Development",
        description:
          "Validation rapide de vos idées avec des prototypes fonctionnels",
        features: [
          "Prototypage rapide",
          "Validation marché",
          "Itération agile",
          "Scalabilité",
        ],
      },
      consulting: {
        title: "Consulting Tech",
        description: "Expertise technique et accompagnement stratégique",
        features: [
          "Architecture",
          "Code Review",
          "Performance",
          "Formation équipe",
        ],
      },
      detailed: {
        webDev: {
          title: "Développement Web",
          description:
            "Applications web modernes et performantes avec les dernières technologies",
          longDescription:
            "Nous créons des applications web sur mesure qui combinent performance, sécurité et expérience utilisateur exceptionnelle. Notre expertise couvre les technologies frontend et backend les plus récentes.",
          features: {
            0: "Progressive Web Apps (PWA)",
            1: "Applications Single Page (SPA)",
            2: "Server-Side Rendering (SSR)",
            3: "API REST & GraphQL",
            4: "Optimisation SEO avancée",
            5: "Performance et Core Web Vitals",
          },
          price: "À partir de 2500€",
          duration: "4-8 semaines",
        },
        mobile: {
          title: "Applications Mobiles",
          description: "Apps natives et cross-platform pour iOS et Android",
          longDescription:
            "Développement d'applications mobiles haute performance pour iOS et Android. Nous utilisons les meilleures technologies cross-platform pour optimiser le temps de développement sans compromettre la qualité.",
          features: {
            0: "Applications React Native",
            1: "Applications Flutter",
            2: "Développement natif iOS/Android",
            3: "Publication sur App Store & Play Store",
            4: "Intégration API et services cloud",
            5: "Maintenance et mises à jour",
          },
          price: "À partir de 3500€",
          duration: "6-12 semaines",
        },
        testing: {
          title: "Tests Automatisés",
          description:
            "Garantir la qualité avec des tests complets et automatisés",
          longDescription:
            "Mise en place d'une stratégie de tests complète pour assurer la fiabilité et la maintenabilit�� de vos applications. Nous automatisons les tests pour réduire les bugs et accélérer les déploiements.",
          features: {
            0: "Tests unitaires et d'intégration",
            1: "Tests end-to-end (E2E)",
            2: "Tests de performance",
            3: "Intégration CI/CD",
            4: "Rapports de couverture",
            5: "Quality Assurance",
          },
          price: "À partir de 1500€",
          duration: "2-4 semaines",
        },
        design: {
          title: "Design & UX/UI",
          description:
            "Expériences utilisateur exceptionnelles et designs modernes",
          longDescription:
            "Conception d'interfaces utilisateur intuitives et d'expériences digitales mémorables. Notre approche design thinking garantit des solutions centrées sur l'utilisateur.",
          features: {
            0: "Recherche utilisateur (UX Research)",
            1: "Design d'interface (UI Design)",
            2: "Prototypage interactif",
            3: "Design System et composants",
            4: "Tests d'utilisabilité",
            5: "Branding et identité visuelle",
          },
          price: "À partir de 2000€",
          duration: "3-6 semaines",
        },
        mvp: {
          title: "MVP Development",
          description:
            "Validation rapide de vos idées avec des prototypes fonctionnels",
          longDescription:
            "Développement rapide de votre Minimum Viable Product pour tester vos hypothèses business et valider votre marché. Approche agile et itérative pour un time-to-market optimal.",
          features: {
            0: "Analyse des besoins et spécifications",
            1: "Prototypage rapide",
            2: "Développement itératif",
            3: "Tests utilisateurs",
            4: "Analytics et métriques",
            5: "Évolution vers version complète",
          },
          price: "À partir de 1800€",
          duration: "2-4 semaines",
        },
        consulting: {
          title: "Consulting Tech",
          description: "Expertise technique et accompagnement stratégique",
          longDescription:
            "Accompagnement technique et stratégique pour optimiser vos projets et équipes. Audit, formation, architecture et bonnes pratiques pour maximiser votre performance technique.",
          features: {
            0: "Audit de code et architecture",
            1: "Formation ��quipes techniques",
            2: "Code review et best practices",
            3: "Optimisation des performances",
            4: "Stratégie technique",
            5: "Accompagnement DevOps",
          },
          price: "À partir de 800€/jour",
          duration: "Sur mesure",
        },
      },
      process: {
        discovery: {
          title: "Découverte",
          description: "Analyse de vos besoins et définition des objectifs",
        },
        design: {
          title: "Conception",
          description: "Design et architecture de la solution",
        },
        development: {
          title: "Développement",
          description: "Implémentation agile avec feedback continu",
        },
        delivery: {
          title: "Livraison",
          description: "Tests, déploiement et accompagnement",
        },
      },
      testimonials: {
        client1: {
          name: "Marie Dubois",
          role: "CTO, TechStartup",
          content:
            "L'équipe ICHTUS IT a transformé notre vision en une application web performante. Leur expertise technique et leur approche collaborative ont été déterminantes.",
        },
        client2: {
          name: "Pierre Martin",
          role: "Directeur Marketing, E-commerce Pro",
          content:
            "Grâce à leur solution de tests automatisés, nous avons réduit les bugs de 80% et accéléré nos déploiements. Un ROI exceptionnel !",
        },
      },
    },
    tech: {
      badge: "Technologies",
      title: "Notre stack",
      titleHighlight: "technologique",
      subtitle:
        "Nous maîtrisons les technologies les plus modernes pour créer des solutions performantes et évolutives.",
      react: "Interface utilisateur moderne",
      nodejs: "Backend performant",
      typescript: "Code robuste et typé",
      nextjs: "Framework full-stack",
      reactnative: "Applications mobiles cross-platform",
      flutter: "Développement mobile natif",
      swift: "Applications iOS natives",
      kotlin: "Applications Android modernes",
    },
    media: {
      badge: "Ils parlent de nous",
      title: "Découvrez",
      titleHighlight: "nos succès",
    },
    testimonials: {
      badge: "Témoignages",
      title: "Ils nous font",
      titleHighlight: "confiance",
    },
    cta: {
      title: "Prêt à transformer vos idées en",
      titleHighlight: "réalité digitale",
      subtitle:
        "Contactez-nous dès aujourd'hui pour discuter de votre projet. Notre équipe est là pour vous accompagner à chaque étape.",
      primary: "Démarrer votre projet",
      secondary: "Planifier un appel",
      quote: "Demander un devis gratuit",
    },
    footer: {
      title: "ICHTUS IT",
      nav: "Navigation",
      contact: "Contact",
      description:
        "Votre partenaire pour le développement d'applications web et mobile modernes.",
      services: "Services",
      company: "Entreprise",
      legal: "Légal",
      copyright: "Tous droits réservés.",
      legalNotice: "Mentions légales.",
      privacyPolicy: "Politique de confidentialité.",
    },
    story: {
      badge: "Notre Histoire",
      title: "De l'innovation à",
      titleHighlight: "l'impact humain",
      genesis: {
        title: "La genèse d'ICHTUS IT",
        description:
          "Fondée avec la vision de démocratiser l'accès aux technologies modernes, ICHTUS IT est née de la passion de créer des solutions digitales qui font vraiment la différence.",
      },
      mission: {
        title: "Notre mission",
        description:
          "Transformer vos idées les plus ambitieuses en réalités digitales performantes, en mettant l'humain au cœur de chaque projet. Nous croyons que la technologie doit servir les hommes, pas l'inverse.",
      },
      engagement: {
        title: "L'engagement ICHTUS",
        description:
          "Chaque ligne de code que nous écrivons, chaque interface que nous designons, chaque solution que nous développons est guid��e par notre engagement : créer un impact positif et durable pour nos clients et leurs utilisateurs.",
      },
      values: {
        title: "Les valeurs qui nous guident",
        excellence: "Excellence technique et innovation",
        transparency: "Transparence et communication",
        support: "Accompagnement personnalisé",
        impact: "Impact positif et durable",
      },
      quote:
        "Chez ICHTUS IT, nous ne créons pas simplement des applications, nous forgeons des ponts entre les rêves de nos clients et la réalité digitale. Chaque projet est une nouvelle aventure humaine.",
      founder: "Ny Hakanto Ratrema",
      founderTitle: "Fondateur & Lead Developer",
    },
    whatsapp: {
      quote:
        "Bonjour ICHTUS IT ! Je souhaiterais obtenir un devis gratuit pour mon projet. Pouvez-vous m'aider ?",
      discuss:
        "Bonjour ICHTUS IT ! Je souhaiterais discuter de mon projet avec vous. Êtes-vous disponible ?",
      defaultMessage:
        "Bonjour ICHTUS IT ! Je suis intéressé(e) par vos services de développement. Pouvons-nous discuter de mon projet ?",
      hoverText: "Discutons de votre projet !",
      startProject:
        "Bonjour ICHTUS IT ! Je souhaite démarrer un projet avec vous. Pouvons-nous discuter de mes besoins ?",
      readyToStart:
        "Bonjour ICHTUS IT ! Je suis prêt à démarrer mon projet digital avec vous. Discutons-en !",
      start:
        "Bonjour ICHTUS IT ! Je souhaite démarrer un projet avec vous. Pouvons-nous discuter de mes besoins ?",
      discuss:
        "Bonjour ICHTUS IT ! J'ai vu vos réalisations et je souhaite discuter de mon projet avec vous. Quand pouvons-nous en parler ?",
    },
    portfolio: {
      badge: "Notre Portfolio",
      title: "Nos",
      titleHighlight: "réalisations",
      titleEnd: "remarquables",
      subtitle:
        "Découvrez nos projets les plus marquants et l'impact que nous avons créé pour nos clients à travers des solutions digitales innovantes.",
      categories: {
        all: "Tous",
        web: "Web",
        mobile: "Mobile",
        ecommerce: "E-commerce",
        saas: "SaaS",
        design: "Design",
      },
      types: {
        web: "Application Web",
        mobile: "Application Mobile",
      },
      status: {
        launched: "Lancé",
        production: "En production",
        beta: "Beta",
      },
      stats: {
        projects: "Projets réalisés",
        satisfaction: "Clients satisfaits",
        users: "Utilisateurs touchés",
        rating: "Note moyenne",
      },
      keyFeatures: "Fonctionnalités clés",
      technologiesUsed: "Technologies utilisées",
      results: "Résultats",
      viewSite: "Voir le site",
      sourceCode: "Code source",
      approachBadge: "Notre Approche",
      approachTitle: "Comment nous créons",
      approachTitleHighlight: "l'excellence",
      approachSubtitle:
        "Chaque projet suit une méthodologie éprouvée qui garantit des résultats exceptionnels",
      process: {
        analysis: {
          title: "Analyse",
          description: "Compréhension approfondie des besoins et objectifs",
        },
        design: {
          title: "Design",
          description: "Conception UX/UI centrée sur l'utilisateur",
        },
        development: {
          title: "Développement",
          description: "Implémentation avec les meilleures technologies",
        },
        testing: {
          title: "Test & Livraison",
          description: "Tests rigoureux et déploiement sécurisé",
        },
      },
      ctaTitle: "Votre projet sera",
      ctaTitleHighlight: "le prochain",
      ctaSubtitle:
        "Rejoignez nos clients satisfaits et créons ensemble votre prochaine réussite digitale.",
      ctaPrimary: "Discuter de mon projet",
      ctaSecondary: "Télécharger nos études de cas",
      projects: {
        eatzee: {
          title: "EatzEE - Application de Livraison",
          description:
            "Plateforme complète de commande et livraison de repas avec interface intuitive et système de paiement intégré.",
          longDescription:
            "Application mobile et web complète pour la livraison de repas, développée avec React Native et Node.js. Intégration de systèmes de paiement, géolocalisation en temps réel, et interface d'administration complète.",
          features: {
            0: "Interface utilisateur intuitive",
            1: "Géolocalisation en temps réel",
            2: "Système de paiement sécurisé",
            3: "Notifications push",
            4: "Dashboard administrateur",
            5: "API REST complète",
          },
          duration: "8 semaines",
          client: "Startup Food-Tech",
        },
        techflow: {
          title: "TechFlow - SaaS Analytics",
          description:
            "Dashboard analytique avanc�� pour le suivi des performances business avec visualisations en temps réel.",
          longDescription:
            "Plateforme SaaS d'analytics développée avec Next.js et TypeScript. Interface moderne avec graphiques interactifs, rapports automatisés et intégrations multiples.",
          features: {
            0: "Dashboard temps réel",
            1: "Rapports automatisés",
            2: "Intégrations API multiples",
            3: "Authentification SSO",
            4: "Export de données",
            5: "Notifications intelligentes",
          },
          duration: "12 semaines",
          client: "TechFlow Inc.",
        },
        shopmax: {
          title: "ShopMax - E-commerce Platform",
          description:
            "Plateforme e-commerce complète avec gestion multi-vendeurs et système de paiement avancé.",
          longDescription:
            "Solution e-commerce complète développée avec React et Node.js. Système multi-vendeurs, gestion des stocks, paiements sécurisés et analytics avancées.",
          features: {
            0: "Multi-vendeurs",
            1: "Gestion des stocks",
            2: "Paiements sécurisés",
            3: "Analytics avancées",
            4: "Interface mobile responsive",
            5: "SEO optimisé",
          },
          duration: "16 semaines",
          client: "ShopMax SARL",
        },
        healthtracker: {
          title: "HealthTracker - App Santé",
          description:
            "Application mobile de suivi santé avec synchronisation donn��es et conseils personnalisés.",
          longDescription:
            "Application de santé développée avec Flutter, permettant le suivi des activités, nutrition et santé générale avec recommandations IA.",
          features: {
            0: "Suivi activités physiques",
            1: "Monitoring nutrition",
            2: "Conseils personnalisés IA",
            3: "Synchronisation données",
            4: "Rappels intelligents",
            5: "Partage avec médecins",
          },
          duration: "10 semaines",
          client: "HealthTech Solutions",
        },
        edulearn: {
          title: "EduLearn - Plateforme LMS",
          description:
            "Système de gestion d'apprentissage avec cours interactifs et suivi de progression.",
          longDescription:
            "LMS complet développé avec Vue.js et Laravel. Gestion de cours, évaluations, certificats et analytics pour institutions éducatives.",
          features: {
            0: "Cours interactifs",
            1: "Vidéoconférence intégrée",
            2: "Système d'\u00e9valuation",
            3: "Certificats automatiques",
            4: "Suivi de progression",
            5: "Mobile responsive",
          },
          duration: "14 semaines",
          client: "EduLearn Academy",
        },
        creativestudio: {
          title: "CreativeStudio - Portfolio Designer",
          description:
            "Plateforme de création de portfolios pour designers et créatifs avec templates modernes.",
          longDescription:
            "Outil de création de portfolios développé avec React et Node.js. Templates customisables, galeries interactives et optimisation SEO automatique.",
          features: {
            0: "Templates responsives",
            1: "Éditeur drag & drop",
            2: "Galeries interactives",
            3: "SEO automatique",
            4: "Custom domain",
            5: "Analytics intégrées",
          },
          duration: "6 semaines",
          client: "Creative Studio Ltd",
        },
      },
    },
    team: {
      badge: "L'humain au cœur de la tech",
      title: "Rencontrez l'équipe",
      titleHighlight: "ICHTUS IT",
      subtitle:
        "Nous sommes plus qu'une équipe de développeurs. Nous sommes une famille unie par la passion de la technologie, l'amour du code bien écrit et la conviction que chaque projet peut avoir un impact positif sur le monde.",
      valuesBadge: "Nos Valeurs",
      valuesTitle: "Ce qui nous",
      valuesTitleHighlight: "unit",
      teamBadge: "Notre Équipe",
      teamTitle: "Les artisans de vos",
      teamTitleHighlight: "projets digitaux",
      allSkills: "Toutes les compétences",
      interests: "Centres d'intérêt",
      cultureBadge: "Notre Culture",
      cultureTitle: "Un environnement de",
      cultureTitleHighlight: "partage et de croissance",
      joinTitle: "Rejoignez notre",
      joinTitleHighlight: "aventure humaine",
      joinSubtitle:
        "Vous partagez nos valeurs ? Vous rêvez de créer des solutions qui ont du sens ? Nous sommes toujours à la recherche de talents passionnés pour grandir ensemble.",
      joinPrimary: "Rejoindre l'équipe",
      joinSecondary: "Nous contacter",
      location: "Madagascar",
      values: {
        humanity: {
          title: "Humanité",
          description:
            "Nous plaçons l'humain au centre de chaque décision, chaque interaction, chaque ligne de code.",
        },
        collaboration: {
          title: "Collaboration",
          description:
            "Ensemble, nous sommes plus forts. Le partage de connaissances et l'entraide sont notre ADN.",
        },
        innovation: {
          title: "Innovation",
          description:
            "Nous explorons constamment de nouvelles technologies pour offrir les meilleures solutions.",
        },
        excellence: {
          title: "Excellence",
          description:
            "Nous visons l'excellence dans chaque projet, sans jamais faire de compromis sur la qualité.",
        },
      },
      culture: {
        sharing: {
          title: "Moments de partage",
          description:
            "Café du matin, code reviews bienveillantes, et sessions de brainstorming créatives",
        },
        learning: {
          title: "Formation continue",
          description:
            "Budget formation, conférences tech, et temps dédié à l'apprentissage pour chaque membre",
        },
        balance: {
          title: "Équilibre vie pro/perso",
          description:
            "Horaires flexibles, télétravail, et respect du temps personnel de chacun",
        },
        innovation: {
          title: "Innovation ouverte",
          description:
            "20% de temps libre pour explorer, expérimenter et contribuer à l'open source",
        },
      },
      members: {
        hakanto: {
          role: "Fondateur & Lead Developer",
          bio: "Passionné par l'innovation technologique et l'impact humain du numérique. Avec plus de 5 ans d'expérience, Hakanto guide l'équipe avec une vision alliant excellence technique et valeurs humaines.",
          quote: "La technologie doit servir l'humain, pas l'inverse.",
          experience: "5+ ans",
          interests: {
            0: "🏔️ Randonnée",
            1: "📚 Lecture",
            2: "🎯 Archerie",
            3: "🌱 Permaculture",
          },
        },
        miora: {
          role: "UX/UI Designer & Front-end Developer",
          bio: "Créatrice d'expériences digitales mémorables, Miora combine sensibilité artistique et expertise technique pour donner vie aux interfaces les plus intuitives.",
          quote:
            "Chaque pixel a sa raison d'être dans l'expérience utilisateur.",
          experience: "4+ ans",
          interests: {
            0: "🎨 Art numérique",
            1: "📸 Photographie",
            2: "🎼 Musique",
            3: "🌺 Jardinage",
          },
        },
        tahiry: {
          role: "Mobile Developer & DevOps",
          bio: "Architecte des solutions mobiles et maître des pipelines de déploiement, Tahiry assure que chaque application fonctionne parfaitement, partout et tout le temps.",
          quote: "Une app mobile parfaite, c'est 90% d'optimisation invisible.",
          experience: "3+ ans",
          interests: {
            0: "🎮 Gaming",
            1: "🚴‍♂️ Cyclisme",
            2: "🔧 Électronique",
            3: "🌊 Surf",
          },
        },
        naina: {
          role: "Backend Developer & Data Engineer",
          bio: "Bâtisseuse d'architectures robustes et gardienne des données, Naina crée les fondations solides sur lesquelles reposent nos applications les plus ambitieuses.",
          quote:
            "Les données racontent des histoires, nous leur donnons une voix.",
          experience: "4+ ans",
          interests: {
            0: "📊 Data Viz",
            1: "🧗‍♀️ Escalade",
            2: "🍳 Cuisine",
            3: "📖 Sciences",
          },
        },
        faly: {
          role: "QA Engineer & Product Manager",
          bio: "Gardien de la qualité et orchestrateur des projets, Faly veille à ce que chaque livraison dépasse les attentes et que chaque process soit optimis��.",
          quote:
            "La qualité n'est pas un hasard, c'est le résultat d'une attention constante.",
          experience: "6+ ans",
          interests: {
            0: "⚽ Football",
            1: "🎭 Théâtre",
            2: "🌍 Voyages",
            3: "📚 Management",
          },
        },
      },
    },
    contact: {
      badge: "Parlons de votre projet",
      title: "Transformons vos idées en",
      titleHighlight: "réalité digitale",
      subtitle:
        "Prêt à donner vie à votre vision ? Contactez-nous dès aujourd'hui pour une consultation gratuite. Notre équipe est là pour vous accompagner à chaque étape de votre transformation digitale.",
      info: {
        email: {
          title: "Email",
          description: "Réponse sous 24h",
        },
        phone: {
          title: "Téléphone",
          description: "Lun-Ven, 8h-18h",
        },
        address: {
          title: "Adresse",
          value: "Antananarivo, Madagascar",
          value2: "Lille, France",
          description: "Rendez-vous sur demande",
        },
        hours: {
          title: "Horaires",
          value: "Lun-Ven: 8h-18h",
          description: "Sam: 9h-13h",
        },
      },
      form: {
        title: "Démarrons votre",
        titleHighlight: "projet ensemble",
        subtitle:
          "Partagez-nous votre vision et nous vous proposerons la meilleure approche pour la concrétiser.",
        labels: {
          name: "Nom complet",
          email: "Email",
          company: "Entreprise",
          phone: "Téléphone",
          service: "Service souhaité",
          budget: "Budget estimé",
          timeline: "Délai souhaité",
          message: "Message",
        },
        placeholders: {
          name: "Votre nom complet",
          email: "votre@email.com",
          company: "Nom de votre entreprise",
          phone: "+261 34 12 345 67",
          service: "Choisir un service",
          budget: "Choisir un budget",
          timeline: "Ex: 3 mois, urgent, flexible...",
          message:
            "Décrivez votre projet, vos objectifs et vos attentes en détail... Plus vous nous en direz, mieux nous pourrons vous accompagner !",
        },
        services: {
          webDev: "Développement Web",
          mobile: "Applications Mobiles",
          design: "Design & UX/UI",
          consulting: "Consulting Tech",
          mvp: "MVP Development",
          other: "Autre",
        },
        budgets: {
          small: "< 5 000€",
          medium: "5 000€ - 15 000€",
          large: "15 000€ - 50 000€",
          enterprise: "> 50 000€",
          discuss: "�� discuter",
        },
        messages: {
          success:
            "Votre message a été envoyé avec succès ! Nous vous répondrons sous 24h.",
          error:
            "Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.",
        },
        submitting: "Envoi en cours...",
        submit: "Envoyer le message",
      },
      whyUs: {
        title: "Pourquoi choisir ICHTUS IT ?",
        consultation: {
          title: "Consultation gratuite",
          description:
            "Premier rendez-vous sans engagement pour analyser vos besoins",
        },
        support: {
          title: "Accompagnement personnalisé",
          description: "Une équipe dédiée pour votre projet du début à la fin",
        },
        response: {
          title: "Réponse rapide",
          description: "Retour sous 24h maximum pour tous vos messages",
        },
        transparency: {
          title: "Transparence totale",
          description: "Devis détaillé et suivi de projet en temps réel",
        },
      },
      cta: {
        title: "Prêt à démarrer ?",
        subtitle: "Discutons de votre projet dès aujourd'hui",
        description:
          "Notre équipe est passionnée par la création de solutions digitales qui font la différence. Contactez-nous pour transformer vos idées en succès !",
      },
    },
    modal: {
      header: {
        title: {
          start: "Commençons votre",
          project: "projet ensemble",
          together: "!",
        },
        subtitle:
          "Choisissez votre méthode de contact préférée pour démarrer cette aventure digitale",
      },
      whatsapp: {
        quickContact: "Contact rapide",
        immediateResponse: "Réponse immédiate",
        description: "Discussion instantanée pour votre projet",
        online: "En ligne",
        message:
          "Bonjour ICHTUS IT ! 🚀 Je souhaite commencer un projet avec vous. Pouvons-nous discuter de mes besoins et objectifs ?",
      },
      form: {
        title: "Envoyez-nous un message",
        subtitle: "Décrivez votre projet en détail",
        placeholders: {
          name: "Votre nom *",
          email: "Votre email *",
          company: "Entreprise",
          phone: "Téléphone",
          message: "Décrivez votre projet en détail... *",
        },
        sending: "Envoi en cours...",
        send: "Envoyer le message",
        success:
          "Votre message a été envoyé avec succès ! Nous vous répondrons sous 24h.",
        error: "Une erreur s'est produite. Veuillez réessayer.",
      },
    },
    blog: {
      loading: "Chargement des articles...",
      badge: "Blog",
      title: "Nos",
      titleHighlight: "Articles",
      subtitle:
        "Découvrez nos dernières publications, conseils et actualités tech.",
      all: "Tous",
      readArticle: "Lire l’article",
    },
  },
  en: {
    common: {
      loading: "Loading...",
      error: "Error",
      close: "Close",
      open: "Open",
      menu: "Menu",
      language: "Language",
      seemore: "See more",
    },
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      team: "Team",
      blog: "Blog",
      contact: "Contact",
      startProject: "Start a project",
    },
    hero: {
      badge: "Technological Innovation",
      title: "Let's develop your",
      titleHighlight: "exceptional digital",
      titleEnd: "projects",
      subtitle:
        "Ichtus IT supports your digital transformation with modern, high-performance and scalable web and mobile solutions.",
      cta: "Start your project",
      portfolio: "View our work",
      stats: {
        clients: "Satisfied clients",
        projects: "Completed projects",
        experience: "Years of experience",
        support: "Reactive support",
      },
    },
    services: {
      badge: "Our Services",
      title: "Custom",
      titleHighlight: "technical",
      titleEnd: "solutions",
      subtitle:
        "From idea to production, we support you with our technical expertise and agile approach to create high-performance digital solutions.",
      featuresIncluded: "Features included",
      technologies: "Technologies",
      getQuote: "Request a quote",
      processBadge: "Our Process",
      processTitle: "How we",
      processTitleHighlight: "work",
      testimonialsBadge: "Client Testimonials",
      testimonialsTitle: "What our",
      testimonialsTitleHighlight: "clients say",
      ctaTitle: "Ready to launch",
      ctaTitleHighlight: "your project",
      ctaSubtitle:
        "Let's discuss your needs and find the perfect solution for your business together.",
      webDev: {
        title: "Web Development",
        description:
          "Modern and performant web applications with the latest technologies",
        features: [
          "Progressive Web Apps",
          "SPA & SSR",
          "REST & GraphQL APIs",
          "SEO Optimization",
        ],
      },
      mobile: {
        title: "Mobile Applications",
        description: "Native and cross-platform apps for iOS and Android",
        features: [
          "React Native",
          "Flutter",
          "Native iOS/Android",
          "Store Publishing",
        ],
      },
      testing: {
        title: "Automated Testing",
        description: "Ensure quality with comprehensive and automated testing",
        features: [
          "Unit Testing",
          "E2E Testing",
          "CI/CD Integration",
          "Quality Assurance",
        ],
      },
      design: {
        title: "Design & UX/UI",
        description: "Exceptional user experiences and modern designs",
        features: [
          "Design System",
          "Prototyping",
          "User Research",
          "Interface Design",
        ],
      },
      mvp: {
        title: "MVP Development",
        description:
          "Rapid validation of your ideas with functional prototypes",
        features: [
          "Rapid Prototyping",
          "Market Validation",
          "Agile Iteration",
          "Scalability",
        ],
      },
      consulting: {
        title: "Tech Consulting",
        description: "Technical expertise and strategic support",
        features: [
          "Architecture",
          "Code Review",
          "Performance",
          "Team Training",
        ],
      },
      detailed: {
        webDev: {
          title: "Web Development",
          description:
            "Modern and performant web applications with the latest technologies",
          longDescription:
            "We create custom web applications that combine performance, security, and exceptional user experience. Our expertise covers the latest frontend and backend technologies.",
          features: {
            0: "Progressive Web Apps (PWA)",
            1: "Single Page Applications (SPA)",
            2: "Server-Side Rendering (SSR)",
            3: "REST & GraphQL APIs",
            4: "Advanced SEO optimization",
            5: "Performance and Core Web Vitals",
          },
          price: "From €2500",
          duration: "4-8 weeks",
        },
        mobile: {
          title: "Mobile Applications",
          description: "Native and cross-platform apps for iOS and Android",
          longDescription:
            "High-performance mobile application development for iOS and Android. We use the best cross-platform technologies to optimize development time without compromising quality.",
          features: {
            0: "React Native applications",
            1: "Flutter applications",
            2: "Native iOS/Android development",
            3: "App Store & Play Store publishing",
            4: "API and cloud services integration",
            5: "Maintenance and updates",
          },
          price: "From €3500",
          duration: "6-12 weeks",
        },
        testing: {
          title: "Automated Testing",
          description:
            "Ensure quality with comprehensive and automated testing",
          longDescription:
            "Implementation of a comprehensive testing strategy to ensure the reliability and maintainability of your applications. We automate tests to reduce bugs and accelerate deployments.",
          features: {
            0: "Unit and integration testing",
            1: "End-to-end (E2E) testing",
            2: "Performance testing",
            3: "CI/CD integration",
            4: "Coverage reports",
            5: "Quality Assurance",
          },
          price: "From €1500",
          duration: "2-4 weeks",
        },
        design: {
          title: "Design & UX/UI",
          description: "Exceptional user experiences and modern designs",
          longDescription:
            "Design of intuitive user interfaces and memorable digital experiences. Our design thinking approach ensures user-centered solutions.",
          features: {
            0: "User research (UX Research)",
            1: "Interface design (UI Design)",
            2: "Interactive prototyping",
            3: "Design System and components",
            4: "Usability testing",
            5: "Branding and visual identity",
          },
          price: "From €2000",
          duration: "3-6 weeks",
        },
        mvp: {
          title: "MVP Development",
          description:
            "Rapid validation of your ideas with functional prototypes",
          longDescription:
            "Rapid development of your Minimum Viable Product to test your business hypotheses and validate your market. Agile and iterative approach for optimal time-to-market.",
          features: {
            0: "Needs analysis and specifications",
            1: "Rapid prototyping",
            2: "Iterative development",
            3: "User testing",
            4: "Analytics and metrics",
            5: "Evolution to full version",
          },
          price: "From €1800",
          duration: "2-4 weeks",
        },
        consulting: {
          title: "Tech Consulting",
          description: "Technical expertise and strategic support",
          longDescription:
            "Technical and strategic support to optimize your projects and teams. Audit, training, architecture and best practices to maximize your technical performance.",
          features: {
            0: "Code and architecture audit",
            1: "Technical team training",
            2: "Code review and best practices",
            3: "Performance optimization",
            4: "Technical strategy",
            5: "DevOps support",
          },
          price: "From €800/day",
          duration: "Custom",
        },
      },
      process: {
        discovery: {
          title: "Discovery",
          description: "Analysis of your needs and definition of objectives",
        },
        design: {
          title: "Design",
          description: "Design and architecture of the solution",
        },
        development: {
          title: "Development",
          description: "Agile implementation with continuous feedback",
        },
        delivery: {
          title: "Delivery",
          description: "Testing, deployment and support",
        },
      },
      testimonials: {
        client1: {
          name: "Marie Dubois",
          role: "CTO, TechStartup",
          content:
            "The ICHTUS IT team transformed our vision into a high-performance web application. Their technical expertise and collaborative approach were decisive.",
        },
        client2: {
          name: "Pierre Martin",
          role: "Marketing Director, E-commerce Pro",
          content:
            "Thanks to their automated testing solution, we reduced bugs by 80% and accelerated our deployments. Exceptional ROI!",
        },
      },
    },
    tech: {
      badge: "Technologies",
      title: "Our technology",
      titleHighlight: "stack",
      subtitle:
        "We master the most modern technologies to create high-performance and scalable solutions.",
      react: "Modern user interface",
      nodejs: "High-performance backend",
      typescript: "Robust and typed code",
      nextjs: "Full-stack framework",
      reactnative: "Cross-platform mobile apps",
      flutter: "Native mobile development",
      swift: "Native iOS applications",
      kotlin: "Modern Android applications",
    },
    testimonials: {
      badge: "Testimonials",
      title: "They",
      titleHighlight: "trust us",
    },
    cta: {
      title: "Ready to turn your ideas into",
      titleHighlight: "digital reality",
      subtitle:
        "Contact us today to discuss your project. Our team is here to support you at every step.",
      primary: "Start your project",
      secondary: "Schedule a call",
      quote: "Get a free quote",
    },
    footer: {
      description:
        "Your partner for modern web and mobile application development.",
      services: "Services",
      company: "Company",
      legal: "Legal",
      copyright: "All rights reserved.",
      legalNotice: "Legal notice.",
      privacyPolicy: "Privacy policy.",
    },
    story: {
      badge: "Our Story",
      title: "From innovation to",
      titleHighlight: "human impact",
      genesis: {
        title: "The genesis of ICHTUS IT",
        description:
          "Founded with the vision of democratizing access to modern technologies, ICHTUS IT was born from the passion to create digital solutions that truly make a difference.",
      },
      mission: {
        title: "Our mission",
        description:
          "Transform your most ambitious ideas into high-performing digital realities, putting humans at the heart of every project. We believe technology should serve people, not the other way around.",
      },
      engagement: {
        title: "The ICHTUS commitment",
        description:
          "Every line of code we write, every interface we design, every solution we develop is guided by our commitment: to create positive and lasting impact for our clients and their users.",
      },
      values: {
        title: "The values that guide us",
        excellence: "Technical excellence and innovation",
        transparency: "Transparency and communication",
        support: "Personalized support",
        impact: "Positive and lasting impact",
      },
      quote:
        "At ICHTUS IT, we don't just create applications, we forge bridges between our clients' dreams and digital reality. Every project is a new human adventure.",
      founder: "Ny Hakanto Ratrema",
      founderTitle: "Founder & Lead Developer",
    },
    media: {
      badge: "They talk about us",
      title: "Discover",
      titleHighlight: "our success",
    },
    whatsapp: {
      quote:
        "Hello ICHTUS IT! I would like to get a free quote for my project. Can you help me?",
      discuss:
        "Hello ICHTUS IT! I would like to discuss my project with you. Are you available?",
      defaultMessage:
        "Hello ICHTUS IT! I am interested in your development services. Can we discuss my project?",
      hoverText: "Let's discuss your project!",
      startProject:
        "Hello ICHTUS IT! I would like to start a project with you. Can we discuss my needs?",
      readyToStart:
        "Hello ICHTUS IT! I am ready to start my digital project with you. Let's discuss it!",
      start:
        "Hello ICHTUS IT! I want to start a project with you. Can we discuss my needs?",
      discuss:
        "Hello ICHTUS IT! I saw your work and would like to discuss my project with you. When can we talk?",
    },
    portfolio: {
      badge: "Our Portfolio",
      title: "Our",
      titleHighlight: "remarkable",
      titleEnd: "achievements",
      subtitle:
        "Discover our most impactful projects and the difference we've made for our clients through innovative digital solutions.",
      categories: {
        all: "All",
        web: "Web",
        mobile: "Mobile",
        ecommerce: "E-commerce",
        saas: "SaaS",
        design: "Design",
      },
      types: {
        web: "Web Application",
        mobile: "Mobile Application",
      },
      status: {
        launched: "Launched",
        production: "In Production",
        beta: "Beta",
      },
      stats: {
        projects: "Projects Completed",
        satisfaction: "Client Satisfaction",
        users: "Users Reached",
        rating: "Average Rating",
      },
      keyFeatures: "Key Features",
      technologiesUsed: "Technologies Used",
      results: "Results",
      viewSite: "View Site",
      sourceCode: "Source Code",
      approachBadge: "Our Approach",
      approachTitle: "How we create",
      approachTitleHighlight: "excellence",
      approachSubtitle:
        "Every project follows a proven methodology that ensures exceptional results",
      process: {
        analysis: {
          title: "Analysis",
          description: "Deep understanding of needs and objectives",
        },
        design: {
          title: "Design",
          description: "User-centered UX/UI design",
        },
        development: {
          title: "Development",
          description: "Implementation with the best technologies",
        },
        testing: {
          title: "Test & Delivery",
          description: "Rigorous testing and secure deployment",
        },
      },
      ctaTitle: "Your project will be",
      ctaTitleHighlight: "the next one",
      ctaSubtitle:
        "Join our satisfied clients and let's create your next digital success together.",
      ctaPrimary: "Discuss my project",
      ctaSecondary: "Download our case studies",
      projects: {
        eatzee: {
          title: "EatzEE - Delivery Application",
          description:
            "Complete food ordering and delivery platform with intuitive interface and integrated payment system.",
          longDescription:
            "Complete mobile and web application for food delivery, developed with React Native and Node.js. Integration of payment systems, real-time geolocation, and complete administration interface.",
          features: {
            0: "Intuitive user interface",
            1: "Real-time geolocation",
            2: "Secure payment system",
            3: "Push notifications",
            4: "Admin dashboard",
            5: "Complete REST API",
          },
          duration: "8 weeks",
          client: "Food-Tech Startup",
        },
        techflow: {
          title: "TechFlow - SaaS Analytics",
          description:
            "Advanced analytics dashboard for business performance tracking with real-time visualizations.",
          longDescription:
            "SaaS analytics platform developed with Next.js and TypeScript. Modern interface with interactive charts, automated reports and multiple integrations.",
          features: {
            0: "Real-time dashboard",
            1: "Automated reports",
            2: "Multiple API integrations",
            3: "SSO authentication",
            4: "Data export",
            5: "Smart notifications",
          },
          duration: "12 weeks",
          client: "TechFlow Inc.",
        },
        shopmax: {
          title: "ShopMax - E-commerce Platform",
          description:
            "Complete e-commerce platform with multi-vendor management and advanced payment system.",
          longDescription:
            "Complete e-commerce solution developed with React and Node.js. Multi-vendor system, inventory management, secure payments and advanced analytics.",
          features: {
            0: "Multi-vendor",
            1: "Inventory management",
            2: "Secure payments",
            3: "Advanced analytics",
            4: "Mobile responsive interface",
            5: "SEO optimized",
          },
          duration: "16 weeks",
          client: "ShopMax SARL",
        },
        healthtracker: {
          title: "HealthTracker - Health App",
          description:
            "Mobile health tracking application with data synchronization and personalized advice.",
          longDescription:
            "Health application developed with Flutter, enabling tracking of activities, nutrition and general health with AI recommendations.",
          features: {
            0: "Physical activity tracking",
            1: "Nutrition monitoring",
            2: "AI personalized advice",
            3: "Data synchronization",
            4: "Smart reminders",
            5: "Sharing with doctors",
          },
          duration: "10 weeks",
          client: "HealthTech Solutions",
        },
        edulearn: {
          title: "EduLearn - LMS Platform",
          description:
            "Learning management system with interactive courses and progress tracking.",
          longDescription:
            "Complete LMS developed with Vue.js and Laravel. Course management, assessments, certificates and analytics for educational institutions.",
          features: {
            0: "Interactive courses",
            1: "Integrated video conferencing",
            2: "Assessment system",
            3: "Automatic certificates",
            4: "Progress tracking",
            5: "Mobile responsive",
          },
          duration: "14 weeks",
          client: "EduLearn Academy",
        },
        creativestudio: {
          title: "CreativeStudio - Portfolio Designer",
          description:
            "Portfolio creation platform for designers and creatives with modern templates.",
          longDescription:
            "Portfolio creation tool developed with React and Node.js. Customizable templates, interactive galleries and automatic SEO optimization.",
          features: {
            0: "Responsive templates",
            1: "Drag & drop editor",
            2: "Interactive galleries",
            3: "Automatic SEO",
            4: "Custom domain",
            5: "Integrated analytics",
          },
          duration: "6 weeks",
          client: "Creative Studio Ltd",
        },
      },
    },
    team: {
      badge: "Human-centered tech",
      title: "Meet the",
      titleHighlight: "ICHTUS IT",
      subtitle:
        "We are more than a team of developers. We are a family united by a passion for technology, love for well-written code, and the belief that every project can have a positive impact on the world.",
      valuesBadge: "Our Values",
      valuesTitle: "What",
      valuesTitleHighlight: "unites us",
      teamBadge: "Our Team",
      teamTitle: "The craftsmen of your",
      teamTitleHighlight: "digital projects",
      allSkills: "All skills",
      interests: "Interests",
      cultureBadge: "Our Culture",
      cultureTitle: "An environment of",
      cultureTitleHighlight: "sharing and growth",
      joinTitle: "Join our",
      joinTitleHighlight: "human adventure",
      joinSubtitle:
        "Do you share our values? Do you dream of creating meaningful solutions? We are always looking for passionate talents to grow together.",
      joinPrimary: "Join the team",
      joinSecondary: "Contact us",
      location: "Madagascar",
      values: {
        humanity: {
          title: "Humanity",
          description:
            "We place humans at the center of every decision, every interaction, every line of code.",
        },
        collaboration: {
          title: "Collaboration",
          description:
            "Together, we are stronger. Knowledge sharing and mutual support are in our DNA.",
        },
        innovation: {
          title: "Innovation",
          description:
            "We constantly explore new technologies to offer the best solutions.",
        },
        excellence: {
          title: "Excellence",
          description:
            "We aim for excellence in every project, never compromising on quality.",
        },
      },
      culture: {
        sharing: {
          title: "Sharing moments",
          description:
            "Morning coffee, thoughtful code reviews, and creative brainstorming sessions",
        },
        learning: {
          title: "Continuous learning",
          description:
            "Training budget, tech conferences, and dedicated learning time for each member",
        },
        balance: {
          title: "Work-life balance",
          description:
            "Flexible hours, remote work, and respect for everyone's personal time",
        },
        innovation: {
          title: "Open innovation",
          description:
            "20% free time to explore, experiment and contribute to open source",
        },
      },
      members: {
        hakanto: {
          role: "Founder & Lead Developer",
          bio: "Passionate about technological innovation and the human impact of digital. With over 5 years of experience, Hakanto guides the team with a vision combining technical excellence and human values.",
          quote: "Technology should serve humans, not the other way around.",
          experience: "5+ years",
          interests: {
            0: "🏔️ Hiking",
            1: "📚 Reading",
            2: "🎯 Archery",
            3: "🌱 Permaculture",
          },
        },
        miora: {
          role: "UX/UI Designer & Front-end Developer",
          bio: "Creator of memorable digital experiences, Miora combines artistic sensibility and technical expertise to bring the most intuitive interfaces to life.",
          quote: "Every pixel has its reason for being in the user experience.",
          experience: "4+ years",
          interests: {
            0: "🎨 Digital art",
            1: "📸 Photography",
            2: "🎼 Music",
            3: "🌺 Gardening",
          },
        },
        tahiry: {
          role: "Mobile Developer & DevOps",
          bio: "Architect of mobile solutions and master of deployment pipelines, Tahiry ensures that every application works perfectly, everywhere and all the time.",
          quote: "A perfect mobile app is 90% invisible optimization.",
          experience: "3+ years",
          interests: {
            0: "🎮 Gaming",
            1: "🚴‍♂️ Cycling",
            2: "🔧 Electronics",
            3: "🌊 Surfing",
          },
        },
        naina: {
          role: "Backend Developer & Data Engineer",
          bio: "Builder of robust architectures and guardian of data, Naina creates the solid foundations on which our most ambitious applications rest.",
          quote: "Data tells stories, we give them a voice.",
          experience: "4+ years",
          interests: {
            0: "📊 Data Viz",
            1: "🧗‍♀️ Rock climbing",
            2: "🍳 Cooking",
            3: "📖 Science",
          },
        },
        faly: {
          role: "QA Engineer & Product Manager",
          bio: "Guardian of quality and project orchestrator, Faly ensures that every delivery exceeds expectations and that every process is optimized.",
          quote:
            "Quality is not an accident, it is the result of constant attention.",
          experience: "6+ years",
          interests: {
            0: "⚽ Football",
            1: "🎭 Theater",
            2: "🌍 Travel",
            3: "📚 Management",
          },
        },
      },
    },
    contact: {
      badge: "Let's talk about your project",
      title: "Let's turn your ideas into",
      titleHighlight: "digital reality",
      subtitle:
        "Ready to bring your vision to life? Contact us today for a free consultation. Our team is here to support you at every step of your digital transformation.",
      info: {
        email: {
          title: "Email",
          description: "Response within 24h",
        },
        phone: {
          title: "Phone",
          description: "Mon-Fri, 8am-6pm",
        },
        address: {
          title: "Address",
          value: "Antananarivo, Madagascar",
          description: "Appointments on request",
        },
        hours: {
          title: "Hours",
          value: "Mon-Fri: 8am-6pm",
          description: "Sat: 9am-1pm",
        },
      },
      form: {
        title: "Let's start your",
        titleHighlight: "project together",
        subtitle:
          "Share your vision with us and we'll propose the best approach to bring it to life.",
        labels: {
          name: "Full name",
          email: "Email",
          company: "Company",
          phone: "Phone",
          service: "Desired service",
          budget: "Estimated budget",
          timeline: "Desired timeline",
          message: "Message",
        },
        placeholders: {
          name: "Your full name",
          email: "your@email.com",
          company: "Your company name",
          phone: "+261 34 12 345 67",
          service: "Choose a service",
          budget: "Choose a budget",
          timeline: "Ex: 3 months, urgent, flexible...",
          message:
            "Describe your project, goals and expectations in detail... The more you tell us, the better we can help you!",
        },
        services: {
          webDev: "Web Development",
          mobile: "Mobile Applications",
          design: "Design & UX/UI",
          consulting: "Tech Consulting",
          mvp: "MVP Development",
          other: "Other",
        },
        budgets: {
          small: "< €5,000",
          medium: "€5,000 - €15,000",
          large: "€15,000 - €50,000",
          enterprise: "> €50,000",
          discuss: "To discuss",
        },
        messages: {
          success:
            "Your message has been sent successfully! We will reply within 24h.",
          error: "An error occurred. Please try again or contact us directly.",
        },
        submitting: "Sending...",
        submit: "Send message",
      },
      whyUs: {
        title: "Why choose ICHTUS IT?",
        consultation: {
          title: "Free consultation",
          description:
            "First appointment with no commitment to analyze your needs",
        },
        support: {
          title: "Personalized support",
          description: "A dedicated team for your project from start to finish",
        },
        response: {
          title: "Quick response",
          description: "Reply within 24h maximum for all your messages",
        },
        transparency: {
          title: "Total transparency",
          description: "Detailed quote and real-time project tracking",
        },
      },
      cta: {
        title: "Ready to get started?",
        subtitle: "Let's discuss your project today",
        description:
          "Our team is passionate about creating digital solutions that make a difference. Contact us to turn your ideas into success!",
      },
    },
    modal: {
      header: {
        title: {
          start: "Let's start your",
          project: "project together",
          together: "!",
        },
        subtitle:
          "Choose your preferred contact method to begin this digital adventure",
      },
      whatsapp: {
        quickContact: "Quick contact",
        immediateResponse: "Immediate response",
        description: "Instant discussion for your project",
        online: "Online",
        message:
          "Hello ICHTUS IT! 🚀 I would like to start a project with you. Can we discuss my needs and objectives?",
      },
      form: {
        title: "Send us a message",
        subtitle: "Describe your project in detail",
        placeholders: {
          name: "Your name *",
          email: "Your email *",
          company: "Company",
          phone: "Phone",
          message: "Describe your project in detail... *",
        },
        sending: "Sending...",
        send: "Send message",
        success:
          "Your message has been sent successfully! We will respond within 24h.",
        error: "An error occurred. Please try again.",
      },
    },
    blog: {
      loading: "Loading articles...",
      badge: "Blog",
      title: "Our",
      titleHighlight: "Articles",
      subtitle: "Discover our latest publications, tips, and tech news.",
      all: "All",
      readArticle: "Read article",
    },
  },
  mg: {
    common: {
      loading: "Miandry...",
      error: "Diso",
      close: "Hidio",
      open: "Sokafy",
      menu: "Safidy",
      language: "Fiteny",
      seemore: "Hijery bebe kokoa",
    },
    nav: {
      home: "Fandraisana",
      services: "Serivisy",
      portfolio: "Asa vita",
      team: "Ekipa",
      blog: "Blog",
      contact: "Fifandraisana",
      startProject: "Manomboka tetikasa",
    },
    hero: {
      badge: "Fanavaozana teknolojia",
      title: "Andao hampivoatra ny",
      titleHighlight: "tetikasa digital",
      titleEnd: "miavaka",
      subtitle:
        "Ichtus IT dia manolotra vahaolana web sy mobile maoderina, mahomby ary azo amboarina ho an'ny fiovana digital.",
      cta: "Manomboka ny tetikasanao",
      portfolio: "Hijery ny asanay",
      stats: {
        clients: "Mpanjifa faly",
        projects: "Tetikasa vita",
        experience: "Taona traikefa",
        support: "Fanampiana haingana",
      },
    },
    services: {
      badge: "Ny serivisy",
      title: "Vahaolana",
      titleHighlight: "ara-teknika",
      titleEnd: "manokana",
      subtitle:
        "Manomboka amin'ny hevitra ka hatramin'ny famokarana, miaraka aminao izahay amin'ny fahaizanay ara-teknika sy fomba fiasa agile mba hamoronana vahaolana digital mahomby.",
      featuresIncluded: "Endri-javatra tafiditra",
      technologies: "Teknolojia",
      getQuote: "Mangataka vidiny",
      processBadge: "Ny Fizotra",
      processTitle: "Ny fomba",
      processTitleHighlight: "fiasanay",
      testimonialsBadge: "Fijoroana Vavolombelona",
      testimonialsTitle: "Izay lazain'ny",
      testimonialsTitleHighlight: "mpanjifanay",
      ctaTitle: "Vonona handefa ny",
      ctaTitleHighlight: "tetikasanao",
      ctaSubtitle:
        "Andao hiresaka momba ny filananao ary hahita vahaolana tonga lafatra ho an'ny orinasanao.",
      webDev: {
        title: "Fampandrosoana Web",
        description:
          "Rindranasa web maoderina sy mahomby miaraka amin'ny teknolojia farany",
        features: [
          "Progressive Web Apps",
          "SPA & SSR",
          "API REST & GraphQL",
          "Fanatsarana SEO",
        ],
      },
      mobile: {
        title: "Rindranasa Finday",
        description: "Apps native sy cross-platform ho an'ny iOS sy Android",
        features: [
          "React Native",
          "Flutter",
          "Native iOS/Android",
          "Famoahana store",
        ],
      },
      testing: {
        title: "Fitsapana Automatique",
        description: "Antoka ny kalitao amin'ny fitsapana feno sy automatique",
        features: [
          "Unit Testing",
          "E2E Testing",
          "CI/CD Integration",
          "Quality Assurance",
        ],
      },
      design: {
        title: "Design & UX/UI",
        description: "Traikefa mpampiasa miavaka sy famolavolana maoderina",
        features: [
          "Design System",
          "Prototyping",
          "User Research",
          "Interface Design",
        ],
      },
      mvp: {
        title: "Fampandrosoana MVP",
        description:
          "Fanamarinana haingana ny hevitrao amin'ny prototype miasa",
        features: [
          "Prototyping haingana",
          "Fanamarinana tsena",
          "Iteration agile",
          "Scalability",
        ],
      },
      consulting: {
        title: "Consulting Tech",
        description: "Fahaiza-manao ara-teknika sy fanohanana stratejika",
        features: [
          "Architecture",
          "Code Review",
          "Performance",
          "Fiofanana ekipa",
        ],
      },
      detailed: {
        webDev: {
          title: "Fampandrosoana Web",
          description:
            "Rindranasa web maoderina sy mahomby miaraka amin'ny teknolojia farany",
          longDescription:
            "Mamorona rindranasa web manokana izahay izay manambatra fahombiazana, fiarovana ary traikefa mpampiasa miavaka. Ny fahaizanay dia mandrakotra ny teknolojia frontend sy backend farany indrindra.",
          features: {
            0: "Progressive Web Apps (PWA)",
            1: "Single Page Applications (SPA)",
            2: "Server-Side Rendering (SSR)",
            3: "API REST & GraphQL",
            4: "Fanatsarana SEO mandroso",
            5: "Performance sy Core Web Vitals",
          },
          price: "Manomboka amin'ny €2500",
          duration: "4-8 herinandro",
        },
        mobile: {
          title: "Rindranasa Finday",
          description: "Apps native sy cross-platform ho an'ny iOS sy Android",
          longDescription:
            "Fampandrosoana rindranasa finday mahomby ho an'ny iOS sy Android. Mampiasa ny teknolojia cross-platform tsara indrindra izahay mba hanatsarana ny fotoana fampandrosoana nefa tsy manimba ny kalitao.",
          features: {
            0: "Rindranasa React Native",
            1: "Rindranasa Flutter",
            2: "Fampandrosoana native iOS/Android",
            3: "Famoahana amin'ny App Store & Play Store",
            4: "Fampidirana API sy serivisy rahona",
            5: "Fikojakojana sy fanavaozana",
          },
          price: "Manomboka amin'ny €3500",
          duration: "6-12 herinandro",
        },
        testing: {
          title: "Fitsapana Automatique",
          description:
            "Antoka ny kalitao amin'ny fitsapana feno sy automatique",
          longDescription:
            "Fametrahan-drafitra fitsapana feno mba hahazoana antoka ny fahatokiana sy ny fahafahana mitazona ny rindranasanao. Automatique ny fitsapana mba hampihenana ny lesoka sy hanafaingana ny deployment.",
          features: {
            0: "Fitsapana unit sy integration",
            1: "Fitsapana end-to-end (E2E)",
            2: "Fitsapana performance",
            3: "Fampidirana CI/CD",
            4: "Tatitra fandrakofana",
            5: "Quality Assurance",
          },
          price: "Manomboka amin'ny €1500",
          duration: "2-4 herinandro",
        },
        design: {
          title: "Design & UX/UI",
          description: "Traikefa mpampiasa miavaka sy famolavolana maoderina",
          longDescription:
            "Famolavolana interface mpampiasa mora azo sy traikefa digital mahatsiahy. Ny fomba fiasa design thinking dia miantoka vahaolana mifantoka amin'ny mpampiasa.",
          features: {
            0: "Fikarohana mpampiasa (UX Research)",
            1: "Famolavolana interface (UI Design)",
            2: "Prototyping interactive",
            3: "Design System sy singa",
            4: "Fitsapana fampiasana",
            5: "Branding sy famantarana hita maso",
          },
          price: "Manomboka amin'ny €2000",
          duration: "3-6 herinandro",
        },
        mvp: {
          title: "Fampandrosoana MVP",
          description:
            "Fanamarinana haingana ny hevitrao amin'ny prototype miasa",
          longDescription:
            "Fampandrosoana haingana ny Minimum Viable Product mba hitsapana ny fiheverana ara-barotra sy hanamarina ny tsenanao. Fomba fiasa agile sy iterative ho an'ny time-to-market tsara indrindra.",
          features: {
            0: "Famakafakana filana sy specifications",
            1: "Prototyping haingana",
            2: "Fampandrosoana iterative",
            3: "Fitsapana mpampiasa",
            4: "Analytics sy metrika",
            5: "Fivoarana mankany amin'ny dikan-teny feno",
          },
          price: "Manomboka amin'ny €1800",
          duration: "2-4 herinandro",
        },
        consulting: {
          title: "Consulting Tech",
          description: "Fahaiza-manao ara-teknika sy fanohanana stratejika",
          longDescription:
            "Fanohanana ara-teknika sy stratejika mba hanatsarana ny tetikasanao sy ny ekipanao. Audit, fiofanana, architecture sy fomba fanao tsara mba hampitombo ny fahombiazananao ara-teknika.",
          features: {
            0: "Audit code sy architecture",
            1: "Fiofanana ekipa ara-teknika",
            2: "Code review sy best practices",
            3: "Fanatsarana performance",
            4: "Paikadin'ny ara-teknika",
            5: "Fanohanana DevOps",
          },
          price: "Manomboka amin'ny €800/andro",
          duration: "Araka ny filana",
        },
      },
      process: {
        discovery: {
          title: "Fahitana",
          description: "Famakafakana ny filananao sy famaritana ny tanjona",
        },
        design: {
          title: "Famolavolana",
          description: "Design sy architecture ny vahaolana",
        },
        development: {
          title: "Fampandrosoana",
          description: "Implementation agile miaraka amin'ny feedback mitohy",
        },
        delivery: {
          title: "Fandefasana",
          description: "Fitsapana, deployment sy fanohanana",
        },
      },
      testimonials: {
        client1: {
          name: "Marie Dubois",
          role: "CTO, TechStartup",
          content:
            "Ny ekipa ICHTUS IT dia nanova ny fiheveranay ho rindranasa web mahomby. Ny fahaizany ara-teknika sy ny fomba fiasa fiaraha-miasa dia tena nandray anjara lehibe.",
        },
        client2: {
          name: "Pierre Martin",
          role: "Talen'ny Marketing, E-commerce Pro",
          content:
            "Noho ny vahaolana fitsapana automatique, nahena 80% ny lesoka ary nanafaingana ny deployment. ROI miavaka!",
        },
      },
    },
    media: {
      badge: "Miresaka anay izy ireo",
      title: "Fantaro",
      titleHighlight: "ny fahombiazanay",
    },
    tech: {
      badge: "Teknolojia",
      title: "Ny stack",
      titleHighlight: "teknolojianay",
      subtitle:
        "Mahafehy ny teknolojia maoderina indrindra izahay mba hamoronana vahaolana mahomby sy azo amboarina.",
      react: "Interface mpampiasa maoderina",
      nodejs: "Backend mahomby",
      typescript: "Code matanjaka sy voasoratra",
      nextjs: "Framework feno",
      reactnative: "Apps finday cross-platform",
      flutter: "Fampandrosoana finday native",
      swift: "Applications iOS native",
      kotlin: "Applications Android maoderina",
    },
    testimonials: {
      badge: "Fijoroana vavolombelona",
      title: "Matoky anay",
      titleHighlight: "izy ireo",
    },
    cta: {
      title: "Vonona hamadika ny hevitrao ho",
      titleHighlight: "zava-misy digital",
      subtitle:
        "Mifandraisa aminay anio mba hiresahana ny tetikasanao. Eo aminao ny ekipanay amin'ny dingana rehetra.",
      primary: "Manomboka ny tetikasanao",
      secondary: "Manao agatho",
      quote: "Mangataka devis maimaim-poana",
    },
    footer: {
      description:
        "Mpiara-miasa aminao amin'ny fampandrosoana rindranasa web sy mobile maoderina.",
      services: "Serivisy",
      company: "Orinasa",
      legal: "Ara-dalàna",
      copyright: "Zo rehetra voatokana.",
      legalNotice: "Fanambarana ara-dalàna.",
      privacyPolicy: "Politika fiarovana ny tsiambaratelo.",
    },
    story: {
      badge: "Ny Tantaranay",
      title: "Avy amin'ny fanavaozana mankany",
      titleHighlight: "amin'ny fiatraikany amin'ny olombelona",
      genesis: {
        title: "Ny fiaingana an'ny ICHTUS IT",
        description:
          "Naorina tamin'ny fahitana ny famokarana ny fidirana amin'ny teknolojia maoderina, ny ICHTUS IT dia teraka avy amin'ny fitiavana hamorona vahaolana digital izay tena misy dikany.",
      },
      mission: {
        title: "Ny iraka",
        description:
          "Manova ny hevitrao be pàna indrindra ho zava-misy digital mahomby, amin'ny fametrahana ny olombelona ao am-pon'ny tetikasa rehetra. Mino izahay fa ny teknolojia dia tokony hanompo ny olona, fa tsy mifamadika.",
      },
      engagement: {
        title: "Ny fanoloran-tena ICHTUS",
        description:
          "Ny andalana code rehetra soratanay, ny interface rehetra famolavolanay, ny vahaolana rehetra ampandrosonay dia tarihin'ny fanoloran-tenanay: hamorona fiatraikany tsara sy maharitra ho an'ny mpanjifanay sy ny mpampiasany.",
      },
      values: {
        title: "Ny soatoavina mitarika anay",
        excellence: "Fahaiza-manao ara-teknika sy fanavaozana",
        transparency: "Fangarahana sy fifandraisana",
        support: "Fanohanana manokana",
        impact: "Fiatraikany tsara sy maharitra",
      },
      quote:
        "Ao amin'ny ICHTUS IT, tsy mamorona rindranasa fotsiny izahay, fa mamorona tetezana eo amin'ny nofinofy ny mpanjifanay sy ny zava-misy digital. Tetikasa tsirairay dia dia malalaky olombelona vaovao.",
      founder: "Ny Hakanto Ratrema",
      founderTitle: "Mpanorina & Lead Developer",
    },
    whatsapp: {
      quote:
        "Salama ICHTUS IT! Mila devis maimaim-poana aho ho an'ny tetikasako. Afaka manampy ahy ve ianao?",
      discuss:
        "Salama ICHTUS IT! Te hiresaka momba ny tetikasako aho. Malalaka ve ianao?",
      defaultMessage:
        "Salama ICHTUS IT! Liana amin'ny serivisy fampandrosoana izay atolotrao aho. Afaka miresaka momba ny tetikasako ve isika?",
      hoverText: "Andao hiresaka momba ny tetikasanao!",
      startProject:
        "Salama ICHTUS IT! Te hanomboka tetikasa miaraka aminao aho. Afaka miresaka momba ny filako ve isika?",
      readyToStart:
        "Salama ICHTUS IT! Vonona hanomboka ny tetikasa digital miaraka aminao aho. Andao hiresaka momba izany!",
      start:
        "Salama ICHTUS IT! Te-hanomboka tetikasa miaraka aminao aho. Afaka miresaka momba ny filako ve isika?",
      discuss:
        "Salama ICHTUS IT! Nahita ny asanareo aho ary te-hiresaka momba ny tetikasako aminao. Rahoviana no afaka miresaka isika?",
    },
    portfolio: {
      badge: "Ny Portfolio",
      title: "Ny",
      titleHighlight: "asa vita",
      titleEnd: "miavaka",
      subtitle:
        "Fantaro ny tetikasa lehibe indrindra nataonay sy ny fiatraikany nataonay ho an'ny mpanjifanay amin'ny alalan'ny vahaolana digital vaovao.",
      categories: {
        all: "Rehetra",
        web: "Web",
        mobile: "Finday",
        ecommerce: "E-commerce",
        saas: "SaaS",
        design: "Design",
      },
      types: {
        web: "Rindranasa Web",
        mobile: "Rindranasa Finday",
      },
      status: {
        launched: "Navoaka",
        production: "Amin'ny famokarana",
        beta: "Beta",
      },
      stats: {
        projects: "Tetikasa vita",
        satisfaction: "Mpanjifa faly",
        users: "Mpampiasa nahatratra",
        rating: "Naoty antonony",
      },
      keyFeatures: "Endri-javatra lehibe",
      technologiesUsed: "Teknolojia nampiasaina",
      results: "Vokatra",
      viewSite: "Hijery ny tranokala",
      sourceCode: "Source code",
      approachBadge: "Ny Fomba Fiasanay",
      approachTitle: "Ny fomba namoronanay",
      approachTitleHighlight: "ny fahaiza-manao",
      approachSubtitle:
        "Tetikasa tsirairay dia manaraka fomba fiasa voaporofo izay miantoka vokatra miavaka",
      process: {
        analysis: {
          title: "Famakafakana",
          description: "Fahatakarana lalina ny filana sy ny tanjona",
        },
        design: {
          title: "Famolavolana",
          description: "Famolavolana UX/UI mifantoka amin'ny mpampiasa",
        },
        development: {
          title: "Fampandrosoana",
          description: "Fampiharana amin'ny teknolojia tsara indrindra",
        },
        testing: {
          title: "Fitsapana sy Fandefasana",
          description: "Fitsapana hentitra sy deployment azo antoka",
        },
      },
      ctaTitle: "Ny tetikasanao ho",
      ctaTitleHighlight: "manaraka",
      ctaSubtitle:
        "Midira amin'ny mpanjifanay faly ary andao hamorona ny fahombiazana digital manaraka.",
      ctaPrimary: "Hiresaka momba ny tetikasako",
      ctaSecondary: "Hisintona ny fanadihadinay",
      projects: {
        eatzee: {
          title: "EatzEE - Rindranasa Fandefasana",
          description:
            "Sehatra feno ho an'ny famandrahana sy fandefasana sakafo miaraka amin'ny interface mora ampiasaina sy rafitra fandoavam-bola mitambatra.",
          longDescription:
            "Rindranasa finday sy web feno ho an'ny fandefasana sakafo, novolavolaina tamin'ny React Native sy Node.js. Fampidirana rafitra fandoavam-bola, geolocalisation amin'ny fotoana tena izy, sy interface fitantanana feno.",
          features: {
            0: "Interface mpampiasa mora azo",
            1: "Geolocalisation amin'ny fotoana tena izy",
            2: "Rafitra fandoavam-bola azo antoka",
            3: "Fampandrenesana push",
            4: "Dashboard administrateur",
            5: "API REST feno",
          },
          duration: "8 herinandro",
          client: "Startup Food-Tech",
        },
        techflow: {
          title: "TechFlow - SaaS Analytics",
          description:
            "Dashboard analytics avo lenta ho an'ny fanaraha-maso ny fahombiazana ara-barotra miaraka amin'ny fampisehoana amin'ny fotoana tena izy.",
          longDescription:
            "Sehatra SaaS analytics novolavolaina tamin'ny Next.js sy TypeScript. Interface maoderina miaraka amin'ny sary an-tsaina interactive, tatitra automatique ary fampidirana maro.",
          features: {
            0: "Dashboard amin'ny fotoana tena izy",
            1: "Tatitra automatique",
            2: "Fampidirana API maro",
            3: "Fanamarinana SSO",
            4: "Fandefasana angon-drakitra",
            5: "Fampandrenesana manan-tsaina",
          },
          duration: "12 herinandro",
          client: "TechFlow Inc.",
        },
        shopmax: {
          title: "ShopMax - Sehatra E-commerce",
          description:
            "Sehatra e-commerce feno miaraka amin'ny fitantanana mpivarotra maro sy rafitra fandoavam-bola avo lenta.",
          longDescription:
            "Vahaolana e-commerce feno novolavolaina tamin'ny React sy Node.js. Rafitra mpivarotra maro, fitantanana tahiry, fandoavam-bola azo antoka ary analytics avo lenta.",
          features: {
            0: "Mpivarotra maro",
            1: "Fitantanana tahiry",
            2: "Fandoavam-bola azo antoka",
            3: "Analytics avo lenta",
            4: "Interface finday responsive",
            5: "SEO optimized",
          },
          duration: "16 herinandro",
          client: "ShopMax SARL",
        },
        healthtracker: {
          title: "HealthTracker - Rindranasa Fahasalamana",
          description:
            "Rindranasa finday fanaraha-maso fahasalamana miaraka amin'ny fampifanarahana angon-drakitra sy torohevitra manokana.",
          longDescription:
            "Rindranasa fahasalamana novolavolaina tamin'ny Flutter, ahafahan'ny fanaraha-maso hetsika, sakafo ary fahasalamana ankapobeny miaraka amin'ny soso-kevitra AI.",
          features: {
            0: "Fanaraha-maso hetsika ara-batana",
            1: "Fanaraha-maso sakafo",
            2: "Torohevitra manokana AI",
            3: "Fampifanarahana angon-drakitra",
            4: "Fampahatsiarovana manan-tsaina",
            5: "Fizarana amin'ny dokotera",
          },
          duration: "10 herinandro",
          client: "HealthTech Solutions",
        },
        edulearn: {
          title: "EduLearn - Sehatra LMS",
          description:
            "Rafitra fitantanana fianarana miaraka amin'ny fampianarana interactive sy fanaraha-maso ny fandrosoana.",
          longDescription:
            "LMS feno novolavolaina tamin'ny Vue.js sy Laravel. Fitantanana fampianarana, fanombanana, taratasy fanamarinana ary analytics ho an'ny andrim-pampianarana.",
          features: {
            0: "Fampianarana interactive",
            1: "Video conferencing mitambatra",
            2: "Rafitra fanombanana",
            3: "Taratasy fanamarinana automatique",
            4: "Fanaraha-maso ny fandrosoana",
            5: "Finday responsive",
          },
          duration: "14 herinandro",
          client: "EduLearn Academy",
        },
        creativestudio: {
          title: "CreativeStudio - Mpamokatra Portfolio",
          description:
            "Sehatra famoronana portfolio ho an'ny mpamokatra sy mpamorona miaraka amin'ny template maoderina.",
          longDescription:
            "Fitaovana famoronana portfolio novolavolaina tamin'ny React sy Node.js. Template azo ovaina, galeria interactive ary fanatsarana SEO automatique.",
          features: {
            0: "Template responsive",
            1: "Editeur drag & drop",
            2: "Galeria interactive",
            3: "SEO automatique",
            4: "Domain manokana",
            5: "Analytics mitambatra",
          },
          duration: "6 herinandro",
          client: "Creative Studio Ltd",
        },
      },
    },
    team: {
      badge: "Olombelona fo-entin'ny teknolojia",
      title: "Ireo mpikambana ato amin'ny",
      titleHighlight: "ICHTUS IT",
      subtitle:
        "Mihoatra noho ny ekipa mpamorona rindranasa izahay. Fianakaviana mitambatra amin'ny fitiavana ny teknolojia, ny fitiavana ny code voasoratra tsara, ary ny finoana fa ny tetikasa rehetra dia afaka misy fiantraikany tsara amin'ny tontolo.",
      valuesBadge: "Ny Soatoavina",
      valuesTitle: "Ny",
      valuesTitleHighlight: "mampiray anay",
      teamBadge: "Ny Ekipa",
      teamTitle: "Mpiasan-kanto amin'ny",
      teamTitleHighlight: "tetikasa digital",
      allSkills: "Fahaiza-manao rehetra",
      interests: "Fahalianan-javatra",
      cultureBadge: "Ny Kolontsaina",
      cultureTitle: "Toerana",
      cultureTitleHighlight: "fizarana sy fitomboana",
      joinTitle: "Andao hiaraka amin'ny",
      joinTitleHighlight: "dia malalaky olombelona",
      joinSubtitle:
        "Mizara ny soatoavinay ve ianao? Manonofy hamorona vahaolana manan-danja ve ianao? Mitady talenta be fitiavana foana izahay mba hitombo miaraka.",
      joinPrimary: "Hiditra amin'ny ekipa",
      joinSecondary: "Mifandraisa aminay",
      location: "Madagasikara",
      values: {
        humanity: {
          title: "Maha-olombelona",
          description:
            "Apetraka eo afovoan'ny fanapahan-kevitra rehetra, fifandraisana rehetra, andalana code rehetra ny olombelona.",
        },
        collaboration: {
          title: "Fiaraha-miasa",
          description:
            "Mitambatra dia matanjaka kokoa isika. Ny fizarana fahalalana sy ny fifampianana dia ADN-nay.",
        },
        innovation: {
          title: "Fanavaozana",
          description:
            "Mikaroka teknolojia vaovao foana izahay mba hanolotra ny vahaolana tsara indrindra.",
        },
        excellence: {
          title: "Fahaiza-manao",
          description:
            "Mikendry ny fahaiza-manao amin'ny tetikasa rehetra izahay, tsy manaiky compromis amin'ny kalitao.",
        },
      },
      culture: {
        sharing: {
          title: "Fotoana fizarana",
          description:
            "Kafe maraina, code review be fitiavana, ary fotoam-pivoriana creative brainstorming",
        },
        learning: {
          title: "Fianarana mitohy",
          description:
            "Budget fiofanana, fihaonamben'ny teknolojia, ary fotoana natokana ho an'ny fianarana ho an'ny mpikambana rehetra",
        },
        balance: {
          title: "Fandanjana fiainana mandeha sy manokana",
          description:
            "Ora afaka ovaina, asa an-trano, ary fanajana ny fotoana manokana an'ny tsirairay",
        },
        innovation: {
          title: "Fanavaozana misokatra",
          description:
            "20% fotoana malalaka hikaroka, hanandrana ary handray anjara amin'ny open source",
        },
      },
      members: {
        hakanto: {
          role: "Mpanorina & Lead Developer",
          bio: "Tia ny fanavaozana ara-teknolojia sy ny fiantraikan'ny digital amin'ny olombelona. Miaraka amin'ny traikefa mihoatra ny 5 taona, Hakanto dia mitarika ny ekipa amin'ny fahitana manambatra ny fahaiza-manao ara-teknika sy ny soatoavina olombelona.",
          quote:
            "Ny teknolojia dia tokony hanompo ny olombelona, fa tsy mifamadika.",
          experience: "5+ taona",
          interests: {
            0: "🏔️ Fandehanana an-tendrombohitra",
            1: "📚 Famakiana",
            2: "🎯 Fanenjehana zana-tsipìka",
            3: "🌱 Permaculture",
          },
        },
        miora: {
          role: "UX/UI Designer & Front-end Developer",
          bio: "Mpamorona traikefa digital tsy hay hadinoina, Miora dia manambatra ny fahatsapana ara-javakanto sy ny fahaiza-manao ara-teknika mba hamelomana ny interface mora ampiasaina indrindra.",
          quote:
            "Ny pixel tsirairay dia manana ny antony hisian'azy amin'ny traikefan'ny mpampiasa.",
          experience: "4+ taona",
          interests: {
            0: "🎨 Zavakanto digital",
            1: "📸 Sary",
            2: "🎼 Mozika",
            3: "🌺 Fambolena",
          },
        },
        tahiry: {
          role: "Mobile Developer & DevOps",
          bio: "Mpanao maritrano ny vahaolana finday sy tompon'ny pipeline deployment, Tahiry dia miantoka fa ny rindranasa rehetra dia miasa tsara, na aiza na aiza ary amin'ny fotoana rehetra.",
          quote:
            "Rindranasa finday tonga lafatra dia 90% fanatsarana tsy hita maso.",
          experience: "3+ taona",
          interests: {
            0: "🎮 Lalao",
            1: "🚴‍♂️ Bisikileta",
            2: "🔧 Elektronika",
            3: "🌊 Surf",
          },
        },
        naina: {
          role: "Backend Developer & Data Engineer",
          bio: "Mpamorona maritrano matanjaka sy mpiambina angon-drakitra, Naina dia mamorona ny fototra mafy izay ipetahan'ny rindranasa be paikady indrindra.",
          quote:
            "Ny angon-drakitra dia mitantara tantara, omenay feo azy ireo.",
          experience: "4+ taona",
          interests: {
            0: "📊 Data Viz",
            1: "🧗‍♀️ Fihaonana vato",
            2: "🍳 Mahandro sakafo",
            3: "📖 Siansa",
          },
        },
        faly: {
          role: "QA Engineer & Product Manager",
          bio: "Mpiambina kalitao sy mpandamina tetikasa, Faly dia miantoka fa ny fandefasana rehetra dia mihoatra ny andrasana ary ny fizotrany rehetra dia voalamina.",
          quote:
            "Ny kalitao dia tsy sendra-doza, vokatry ny fijerena tsy tapaka io.",
          experience: "6+ taona",
          interests: {
            0: "⚽ Baolina kitra",
            1: "🎭 Teatra",
            2: "🌍 Dia",
            3: "📚 Fitantanana",
          },
        },
      },
    },
    contact: {
      badge: "Andao hiresaka momba ny tetikasanao",
      title: "Andao hampova ny hevitrao ho",
      titleHighlight: "zava-misy digital",
      subtitle:
        "Vonona hanome aina ny fahitanao ve? Mifandraisa aminay androany mba hahazo consultation maimaim-poana. Eo aminao ny ekipanay amin'ny dingana rehetra amin'ny fiovana digital.",
      info: {
        email: {
          title: "Email",
          description: "Valiny ao anatin'ny 24 ora",
        },
        phone: {
          title: "Telefaona",
          description: "Alat-Zom, 8ora-18ora",
        },
        address: {
          title: "Adiresy",
          value: "Antananarivo, Madagasikara",
          description: "Fihaonana araka ny fangatahana",
        },
        hours: {
          title: "Ora fiasana",
          value: "Alat-Zom: 8ora-18ora",
          description: "Sab: 9ora-13ora",
        },
      },
      form: {
        title: "Andao hanomboka ny",
        titleHighlight: "tetikasa miaraka",
        subtitle:
          "Zarao aminay ny fahitanareo ary hanoro ny fomba tsara indrindra hampihatra azy izahay.",
        labels: {
          name: "Anarana feno",
          email: "Email",
          company: "Orinasa",
          phone: "Telefaona",
          service: "Serivisy tadiavina",
          budget: "Budget tombanana",
          timeline: "Fe-potoana tadiavina",
          message: "Hafatra",
        },
        placeholders: {
          name: "Ny anaranareo feno",
          email: "ny@email.com",
          company: "Anaran'ny orinasanareo",
          phone: "+261 34 12 345 67",
          service: "Hisafidy serivisy",
          budget: "Hisafidy budget",
          timeline: "Oh: 3 volana, maika, azo ovaina...",
          message:
            "Hazavao ny tetikasanareo, ny tanjonareo ary ny andrasanareo amin'ny antsipiriany... Arakaraka ny hazavana omenao dia ho tsara kokoa ny fanampianay!",
        },
        services: {
          webDev: "Fampandrosoana Web",
          mobile: "Rindranasa Finday",
          design: "Design & UX/UI",
          consulting: "Consulting Tech",
          mvp: "Fampandrosoana MVP",
          other: "Hafa",
        },
        budgets: {
          small: "< €5,000",
          medium: "€5,000 - €15,000",
          large: "€15,000 - €50,000",
          enterprise: "> €50,000",
          discuss: "Hiresahana",
        },
        messages: {
          success:
            "Lasa soa aman-tsara ny hafatranareo! Hamaly ao anatin'ny 24 ora izahay.",
          error:
            "Nisy diso nitranga. Andramo indray azafady na mifandraisa mivantana aminay.",
        },
        submitting: "Mandefa...",
        submit: "Mandefa hafatra",
      },
      whyUs: {
        title: "Maninona no hisafidy an'ny ICHTUS IT?",
        consultation: {
          title: "Consultation maimaim-poana",
          description:
            "Fihaonana voalohany tsy misy fanoloran-tena handinihana ny filananareo",
        },
        support: {
          title: "Fanampiana manokana",
          description:
            "Ekipa natokana ho an'ny tetikasanareo hatramin'ny fiandohana ka hatramin'ny farany",
        },
        response: {
          title: "Valiny haingana",
          description: "Valiny ao anatin'ny 24 ora ho an'ny hafatra rehetra",
        },
        transparency: {
          title: "Fahamarinana tanteraka",
          description:
            "Devis amin'ny antsipiriany sy fanaraha-maso tetikasa amin'ny fotoana tena izy",
        },
      },
      cta: {
        title: "Vonona hanomboka ve?",
        subtitle: "Andao hiresaka momba ny tetikasanareo androany",
        description:
          "Tia mamorona vahaolana digital izay mahatonga ny fiovana ny ekipanay. Mifandraisa aminay mba hampova ny hevitrao ho fahombiazana!",
      },
    },
    modal: {
      header: {
        title: {
          start: "Andao hanomboka ny",
          project: "tetikasa miaraka",
          together: "!",
        },
        subtitle:
          "Safidio ny fomba fifandraisana tianao mba hanombohana io aventure digital io",
      },
      whatsapp: {
        quickContact: "Fifandraisana haingana",
        immediateResponse: "Valiny avy hatrany",
        description: "Resaka avy hatrany ho an'ny tetikasanao",
        online: "An-tserasera",
        message:
          "Manao ahoana ICHTUS IT! 🚀 Te hanomboka tetikasa miaraka aminareo aho. Afaka miresaka momba ny filako sy ny tanjoko ve isika?",
      },
      form: {
        title: "Andefa hafatra aminay",
        subtitle: "Farito amin'ny antsipiriany ny tetikasanao",
        placeholders: {
          name: "Ny anaranao *",
          email: "Ny email-nao *",
          company: "Orinasa",
          phone: "Telefaonina",
          message: "Farito amin'ny antsipiriany ny tetikasanao... *",
        },
        sending: "Mandefa...",
        send: "Andefa ny hafatra",
        success:
          "Lasa tsara ny hafatrao! Hamaly anao izahay ao anatin'ny 24 ora.",
        error: "Nisy diso. Andramo indray azafady.",
      },
    },
    blog: {
      loading: "Mampiditra lahatsoratra...",
      badge: "Bilaogy",
      title: "Ny",
      titleHighlight: "Lahatsoratra",
      subtitle:
        "Fantaro ny famoahana, torohevitra ary vaovao farany momba ny teknolojia.",
      all: "Rehetra",
      readArticle: "Vakio ny lahatsoratra",
    },
  },
  "pt-br": {
    common: {
      loading: "Carregando...",
      error: "Erro",
      close: "Fechar",
      open: "Abrir",
      menu: "Menu",
      language: "Idioma",
      seemore: "Ver mais",
    },
    nav: {
      home: "Início",
      services: "Serviços",
      portfolio: "Portfólio",
      team: "Equipe",
      blog: "Blog",
      contact: "Contato",
      startProject: "Iniciar projeto",
    },
    hero: {
      badge: "Inovação Tecnológica",
      title: "Vamos desenvolver seus",
      titleHighlight: "projetos digitais",
      titleEnd: "excepcionais",
      subtitle:
        "A Ichtus IT acompanha sua transformação digital com soluções web e mobile modernas, performáticas e escaláveis.",
      cta: "Iniciar seu projeto",
      portfolio: "Ver nosso trabalho",
      stats: {
        clients: "Clientes satisfeitos",
        projects: "Projetos realizados",
        experience: "Anos de experiência",
        support: "Suporte reativo",
      },
    },
    services: {
      badge: "Nossos Serviços",
      title: "Soluções",
      titleHighlight: "técnicas",
      titleEnd: "personalizadas",
      subtitle:
        "Da ideia à produção, nós te acompanhamos com nossa expertise técnica e abordagem ágil para criar soluções digitais de alta performance.",
      featuresIncluded: "Funcionalidades incluídas",
      technologies: "Tecnologias",
      getQuote: "Solicitar orçamento",
      processBadge: "Nosso Processo",
      processTitle: "Como",
      processTitleHighlight: "trabalhamos",
      testimonialsBadge: "Depoimentos de Clientes",
      testimonialsTitle: "O que dizem",
      testimonialsTitleHighlight: "nossos clientes",
      ctaTitle: "Pronto para lançar",
      ctaTitleHighlight: "seu projeto",
      ctaSubtitle:
        "Vamos discutir suas necessidades e encontrar juntos a solução perfeita para sua empresa.",
      webDev: {
        title: "Desenvolvimento Web",
        description:
          "Aplicações web modernas e performáticas com as últimas tecnologias",
        features: [
          "Progressive Web Apps",
          "SPA & SSR",
          "APIs REST & GraphQL",
          "Otimização SEO",
        ],
      },
      mobile: {
        title: "Aplicações Mobile",
        description: "Apps nativos e cross-platform para iOS e Android",
        features: [
          "React Native",
          "Flutter",
          "Nativo iOS/Android",
          "Publicação nas lojas",
        ],
      },
      testing: {
        title: "Testes Automatizados",
        description:
          "Garantir a qualidade com testes completos e automatizados",
        features: [
          "Testes unitários",
          "Testes E2E",
          "Integração CI/CD",
          "Quality Assurance",
        ],
      },
      design: {
        title: "Design & UX/UI",
        description: "Experiências do usuário excepcionais e designs modernos",
        features: [
          "Design System",
          "Prototipagem",
          "Pesquisa do Usuário",
          "Design de Interface",
        ],
      },
      mvp: {
        title: "Desenvolvimento MVP",
        description:
          "Validação rápida de suas ideias com protótipos funcionais",
        features: [
          "Prototipagem rápida",
          "Validação de mercado",
          "Iteração ágil",
          "Escalabilidade",
        ],
      },
      consulting: {
        title: "Consultoria Tech",
        description: "Expertise técnica e acompanhamento estratégico",
        features: [
          "Arquitetura",
          "Code Review",
          "Performance",
          "Treinamento de equipe",
        ],
      },
      detailed: {
        webDev: {
          title: "Desenvolvimento Web",
          description:
            "Aplicações web modernas e performáticas com as últimas tecnologias",
          longDescription:
            "Criamos aplicações web personalizadas que combinam performance, segurança e experiência do usuário excepcional. Nossa expertise cobre as tecnologias frontend e backend mais recentes.",
          features: {
            0: "Progressive Web Apps (PWA)",
            1: "Single Page Applications (SPA)",
            2: "Server-Side Rendering (SSR)",
            3: "APIs REST & GraphQL",
            4: "Otimização SEO avançada",
            5: "Performance e Core Web Vitals",
          },
          price: "A partir de €2500",
          duration: "4-8 semanas",
        },
        mobile: {
          title: "Aplicações Mobile",
          description: "Apps nativos e cross-platform para iOS e Android",
          longDescription:
            "Desenvolvimento de aplicações mobile de alta performance para iOS e Android. Utilizamos as melhores tecnologias cross-platform para otimizar o tempo de desenvolvimento sem comprometer a qualidade.",
          features: {
            0: "Aplicações React Native",
            1: "Aplicações Flutter",
            2: "Desenvolvimento nativo iOS/Android",
            3: "Publicação na App Store & Play Store",
            4: "Integração de APIs e serviços em nuvem",
            5: "Manutenção e atualizações",
          },
          price: "A partir de €3500",
          duration: "6-12 semanas",
        },
        testing: {
          title: "Testes Automatizados",
          description:
            "Garantir a qualidade com testes completos e automatizados",
          longDescription:
            "Implementação de uma estratégia de testes abrangente para garantir a confiabilidade e manutenibilidade de suas aplicações. Automatizamos testes para reduzir bugs e acelerar deployments.",
          features: {
            0: "Testes unitários e de integração",
            1: "Testes end-to-end (E2E)",
            2: "Testes de performance",
            3: "Integração CI/CD",
            4: "Relatórios de cobertura",
            5: "Quality Assurance",
          },
          price: "A partir de €1500",
          duration: "2-4 semanas",
        },
        design: {
          title: "Design & UX/UI",
          description:
            "Experiências do usuário excepcionais e designs modernos",
          longDescription:
            "Design de interfaces de usuário intuitivas e experiências digitais memoráveis. Nossa abordagem de design thinking garante soluções centradas no usuário.",
          features: {
            0: "Pesquisa do usuário (UX Research)",
            1: "Design de interface (UI Design)",
            2: "Prototipagem interativa",
            3: "Design System e componentes",
            4: "Testes de usabilidade",
            5: "Branding e identidade visual",
          },
          price: "A partir de €2000",
          duration: "3-6 semanas",
        },
        mvp: {
          title: "Desenvolvimento MVP",
          description:
            "Validação rápida de suas ideias com protótipos funcionais",
          longDescription:
            "Desenvolvimento rápido do seu Minimum Viable Product para testar suas hipóteses de negócio e validar seu mercado. Abordagem ágil e iterativa para time-to-market otimizado.",
          features: {
            0: "Análise de necessidades e especificações",
            1: "Prototipagem rápida",
            2: "Desenvolvimento iterativo",
            3: "Testes de usuário",
            4: "Analytics e métricas",
            5: "Evolução para versão completa",
          },
          price: "A partir de €1800",
          duration: "2-4 semanas",
        },
        consulting: {
          title: "Consultoria Tech",
          description: "Expertise técnica e acompanhamento estratégico",
          longDescription:
            "Acompanhamento técnico e estratégico para otimizar seus projetos e equipes. Auditoria, treinamento, arquitetura e boas práticas para maximizar sua performance técnica.",
          features: {
            0: "Auditoria de código e arquitetura",
            1: "Treinamento de equipes técnicas",
            2: "Code review e melhores práticas",
            3: "Otimização de performance",
            4: "Estratégia técnica",
            5: "Acompanhamento DevOps",
          },
          price: "A partir de €800/dia",
          duration: "Personalizado",
        },
      },
      process: {
        discovery: {
          title: "Descoberta",
          description: "Análise de suas necessidades e definição de objetivos",
        },
        design: {
          title: "Design",
          description: "Design e arquitetura da solução",
        },
        development: {
          title: "Desenvolvimento",
          description: "Implementação ágil com feedback contínuo",
        },
        delivery: {
          title: "Entrega",
          description: "Testes, deploy e acompanhamento",
        },
      },
      testimonials: {
        client1: {
          name: "Marie Dubois",
          role: "CTO, TechStartup",
          content:
            "A equipe ICHTUS IT transformou nossa visão em uma aplicação web de alta performance. Sua expertise técnica e abordagem colaborativa foram decisivas.",
        },
        client2: {
          name: "Pierre Martin",
          role: "Diretor de Marketing, E-commerce Pro",
          content:
            "Graças à solução de testes automatizados, reduzimos bugs em 80% e aceleramos nossos deployments. ROI excepcional!",
        },
      },
    },
    media: {
      badge: "Eles falam sobre nós",
      title: "Descubra",
      titleHighlight: "nossos sucessos",
    },
    tech: {
      badge: "Tecnologias",
      title: "Nossa stack",
      titleHighlight: "tecnológica",
      subtitle:
        "Dominamos as tecnologias mais modernas para criar soluções performáticas e escaláveis.",
      react: "Interface de usuário moderna",
      nodejs: "Backend performático",
      typescript: "Código robusto e tipado",
      nextjs: "Framework full-stack",
      reactnative: "Apps mobile cross-platform",
      flutter: "Desenvolvimento mobile nativo",
      swift: "Aplicações iOS nativas",
      kotlin: "Aplicações Android modernas",
    },
    testimonials: {
      badge: "Depoimentos",
      title: "Eles",
      titleHighlight: "confiam em nós",
    },
    cta: {
      title: "Pronto para transformar suas ideias em",
      titleHighlight: "realidade digital",
      subtitle:
        "Entre em contato hoje para discutir seu projeto. Nossa equipe está aqui para te acompanhar em cada etapa.",
      primary: "Iniciar seu projeto",
      secondary: "Agendar uma chamada",
      quote: "Solicitar orçamento grátis",
    },
    footer: {
      description:
        "Seu parceiro para desenvolvimento de aplicações web e mobile modernas.",
      services: "Serviços",
      company: "Empresa",
      legal: "Legal",
      copyright: "Todos os direitos reservados.",
      legalNotice: "Aviso legal.",
      privacyPolicy: "Política de privacidade.",
    },
    story: {
      badge: "Nossa História",
      title: "Da inovação ao",
      titleHighlight: "impacto humano",
      genesis: {
        title: "A gênese da ICHTUS IT",
        description:
          "Fundada com a visão de democratizar o acesso às tecnologias modernas, a ICHTUS IT nasceu da paixão de criar soluções digitais que realmente fazem a diferença.",
      },
      mission: {
        title: "Nossa missão",
        description:
          "Transformar suas ideias mais ambiciosas em realidades digitais performáticas, colocando o humano no centro de cada projeto. Acreditamos que a tecnologia deve servir às pessoas, não o contrário.",
      },
      engagement: {
        title: "O compromisso ICHTUS",
        description:
          "Cada linha de código que escrevemos, cada interface que projetamos, cada solução que desenvolvemos é guiada pelo nosso compromisso: criar impacto positivo e duradouro para nossos clientes e seus usuários.",
      },
      values: {
        title: "Os valores que nos guiam",
        excellence: "Excelência técnica e inovação",
        transparency: "Transparência e comunicação",
        support: "Acompanhamento personalizado",
        impact: "Impacto positivo e duradouro",
      },
      quote:
        "Na ICHTUS IT, não criamos apenas aplicações, forjamos pontes entre os sonhos de nossos clientes e a realidade digital. Cada projeto é uma nova aventura humana.",
      founder: "Ny Hakanto Ratrema",
      founderTitle: "Fundador & Lead Developer",
    },
    whatsapp: {
      quote:
        "Olá ICHTUS IT! Gostaria de obter um orçamento gratuito para meu projeto. Podem me ajudar?",
      discuss:
        "Olá ICHTUS IT! Gostaria de discutir meu projeto com vocês. Estão disponíveis?",
      defaultMessage:
        "Olá ICHTUS IT! Estou interessado(a) em seus serviços de desenvolvimento. Podemos discutir meu projeto?",
      hoverText: "Vamos discutir seu projeto!",
      startProject:
        "Olá ICHTUS IT! Gostaria de começar um projeto com vocês. Podemos discutir minhas necessidades?",
      readyToStart:
        "Olá ICHTUS IT! Estou pronto para começar meu projeto digital com vocês. Vamos discutir!",
      start:
        "Olá ICHTUS IT! Quero iniciar um projeto com vocês. Podemos discutir minhas necessidades?",
      discuss:
        "Olá ICHTUS IT! Vi o trabalho de vocês e gostaria de discutir meu projeto. Quando podemos conversar?",
    },
    portfolio: {
      badge: "Nosso Portfólio",
      title: "Nossas",
      titleHighlight: "realizações",
      titleEnd: "notáveis",
      subtitle:
        "Descubra nossos projetos mais impactantes e a diferença que fizemos para nossos clientes através de soluções digitais inovadoras.",
      categories: {
        all: "Todos",
        web: "Web",
        mobile: "Mobile",
        ecommerce: "E-commerce",
        saas: "SaaS",
        design: "Design",
      },
      types: {
        web: "Aplicação Web",
        mobile: "Aplicação Mobile",
      },
      status: {
        launched: "Lançado",
        production: "Em Produção",
        beta: "Beta",
      },
      stats: {
        projects: "Projetos Realizados",
        satisfaction: "Satisfação do Cliente",
        users: "Usuários Alcançados",
        rating: "Avaliação Média",
      },
      keyFeatures: "Funcionalidades Principais",
      technologiesUsed: "Tecnologias Utilizadas",
      results: "Resultados",
      viewSite: "Ver Site",
      sourceCode: "Código Fonte",
      approachBadge: "Nossa Abordagem",
      approachTitle: "Como criamos",
      approachTitleHighlight: "excelência",
      approachSubtitle:
        "Cada projeto segue uma metodologia comprovada que garante resultados excepcionais",
      process: {
        analysis: {
          title: "Análise",
          description: "Compreensão profunda das necessidades e objetivos",
        },
        design: {
          title: "Design",
          description: "Design UX/UI centrado no usuário",
        },
        development: {
          title: "Desenvolvimento",
          description: "Implementação com as melhores tecnologias",
        },
        testing: {
          title: "Teste e Entrega",
          description: "Testes rigorosos e deploy seguro",
        },
      },
      ctaTitle: "Seu projeto será",
      ctaTitleHighlight: "o próximo",
      ctaSubtitle:
        "Junte-se aos nossos clientes satisfeitos e vamos criar juntos seu próximo sucesso digital.",
      ctaPrimary: "Discutir meu projeto",
      ctaSecondary: "Baixar nossos estudos de caso",
      projects: {
        eatzee: {
          title: "EatzEE - Aplicativo de Delivery",
          description:
            "Plataforma completa de pedidos e entrega de comida com interface intuitiva e sistema de pagamento integrado.",
          longDescription:
            "Aplicativo mobile e web completo para delivery de comida, desenvolvido com React Native e Node.js. Integração de sistemas de pagamento, geolocalização em tempo real e interface de administração completa.",
          features: {
            0: "Interface de usuário intuitiva",
            1: "Geolocalização em tempo real",
            2: "Sistema de pagamento seguro",
            3: "Notificações push",
            4: "Dashboard administrativo",
            5: "API REST completa",
          },
          duration: "8 semanas",
          client: "Startup Food-Tech",
        },
        techflow: {
          title: "TechFlow - SaaS Analytics",
          description:
            "Dashboard analítico avançado para acompanhamento de performance de negócios com visualizações em tempo real.",
          longDescription:
            "Plataforma SaaS de analytics desenvolvida com Next.js e TypeScript. Interface moderna com gráficos interativos, relatórios automatizados e múltiplas integrações.",
          features: {
            0: "Dashboard em tempo real",
            1: "Relatórios automatizados",
            2: "Múltiplas integrações de API",
            3: "Autenticação SSO",
            4: "Exportação de dados",
            5: "Notificações inteligentes",
          },
          duration: "12 semanas",
          client: "TechFlow Inc.",
        },
        shopmax: {
          title: "ShopMax - Plataforma E-commerce",
          description:
            "Plataforma e-commerce completa com gestão multi-vendedores e sistema de pagamento avançado.",
          longDescription:
            "Solução e-commerce completa desenvolvida com React e Node.js. Sistema multi-vendedores, gestão de estoque, pagamentos seguros e analytics avançadas.",
          features: {
            0: "Multi-vendedores",
            1: "Gestão de estoque",
            2: "Pagamentos seguros",
            3: "Analytics avançadas",
            4: "Interface mobile responsiva",
            5: "SEO otimizado",
          },
          duration: "16 semanas",
          client: "ShopMax SARL",
        },
        healthtracker: {
          title: "HealthTracker - App de Saúde",
          description:
            "Aplicativo mobile de acompanhamento de saúde com sincronização de dados e conselhos personalizados.",
          longDescription:
            "Aplicativo de saúde desenvolvido com Flutter, permitindo acompanhamento de atividades, nutrição e saúde geral com recomendações de IA.",
          features: {
            0: "Acompanhamento de atividades físicas",
            1: "Monitoramento nutricional",
            2: "Conselhos personalizados com IA",
            3: "Sincronização de dados",
            4: "Lembretes inteligentes",
            5: "Compartilhamento com médicos",
          },
          duration: "10 semanas",
          client: "HealthTech Solutions",
        },
        edulearn: {
          title: "EduLearn - Plataforma LMS",
          description:
            "Sistema de gestão de aprendizagem com cursos interativos e acompanhamento de progresso.",
          longDescription:
            "LMS completo desenvolvido com Vue.js e Laravel. Gestão de cursos, avaliações, certificados e analytics para instituições educacionais.",
          features: {
            0: "Cursos interativos",
            1: "Videoconferência integrada",
            2: "Sistema de avaliação",
            3: "Certificados automáticos",
            4: "Acompanhamento de progresso",
            5: "Mobile responsivo",
          },
          duration: "14 semanas",
          client: "EduLearn Academy",
        },
        creativestudio: {
          title: "CreativeStudio - Designer de Portfólio",
          description:
            "Plataforma de criação de portfólios para designers e criativos com templates modernos.",
          longDescription:
            "Ferramenta de criação de portfólios desenvolvida com React e Node.js. Templates customizáveis, galerias interativas e otimização SEO automática.",
          features: {
            0: "Templates responsivos",
            1: "Editor drag & drop",
            2: "Galerias interativas",
            3: "SEO automático",
            4: "Domínio personalizado",
            5: "Analytics integradas",
          },
          duration: "6 semanas",
          client: "Creative Studio Ltd",
        },
      },
    },
    team: {
      badge: "Humano no centro da tech",
      title: "Conheça a equipe",
      titleHighlight: "ICHTUS IT",
      subtitle:
        "Somos mais que uma equipe de desenvolvedores. Somos uma família unida pela paixão por tecnologia, amor por código bem escrito e a convicção de que cada projeto pode ter um impacto positivo no mundo.",
      valuesBadge: "Nossos Valores",
      valuesTitle: "O que nos",
      valuesTitleHighlight: "une",
      teamBadge: "Nossa Equipe",
      teamTitle: "Os artesãos de seus",
      teamTitleHighlight: "projetos digitais",
      allSkills: "Todas as habilidades",
      interests: "Interesses",
      cultureBadge: "Nossa Cultura",
      cultureTitle: "Um ambiente de",
      cultureTitleHighlight: "compartilhamento e crescimento",
      joinTitle: "Junte-se à nossa",
      joinTitleHighlight: "aventura humana",
      joinSubtitle:
        "Você compartilha nossos valores? Sonha em criar soluções que fazem sentido? Estamos sempre em busca de talentos apaixonados para crescer juntos.",
      joinPrimary: "Entrar na equipe",
      joinSecondary: "Entrar em contato",
      location: "Madagascar",
      values: {
        humanity: {
          title: "Humanidade",
          description:
            "Colocamos o humano no centro de cada decisão, cada interação, cada linha de código.",
        },
        collaboration: {
          title: "Colaboração",
          description:
            "Juntos, somos mais fortes. O compartilhamento de conhecimento e a ajuda mútua estão em nosso DNA.",
        },
        innovation: {
          title: "Inovação",
          description:
            "Exploramos constantemente novas tecnologias para oferecer as melhores soluções.",
        },
        excellence: {
          title: "Excelência",
          description:
            "Visamos a excelência em cada projeto, sem nunca comprometer a qualidade.",
        },
      },
      culture: {
        sharing: {
          title: "Momentos de compartilhamento",
          description:
            "Café da manhã, revisões de código atenciosas e sessões de brainstorming criativas",
        },
        learning: {
          title: "Aprendizado contínuo",
          description:
            "Orçamento para treinamento, conferências tech e tempo dedicado ao aprendizado para cada membro",
        },
        balance: {
          title: "Equilíbrio vida-trabalho",
          description:
            "Horários flexíveis, trabalho remoto e respeito ao tempo pessoal de cada um",
        },
        innovation: {
          title: "Inovação aberta",
          description:
            "20% de tempo livre para explorar, experimentar e contribuir com open source",
        },
      },
      members: {
        hakanto: {
          role: "Fundador & Lead Developer",
          bio: "Apaixonado por inovação tecnológica e o impacto humano do digital. Com mais de 5 anos de experiência, Hakanto guia a equipe com uma visão que combina excelência técnica e valores humanos.",
          quote: "A tecnologia deve servir aos humanos, não o contrário.",
          experience: "5+ anos",
          interests: {
            0: "🏔️ Trilhas",
            1: "📚 Leitura",
            2: "🎯 Tiro com arco",
            3: "🌱 Permacultura",
          },
        },
        miora: {
          role: "UX/UI Designer & Front-end Developer",
          bio: "Criadora de experiências digitais memoráveis, Miora combina sensibilidade artística e expertise técnica para dar vida às interfaces mais intuitivas.",
          quote: "Cada pixel tem sua razão de ser na experiência do usuário.",
          experience: "4+ anos",
          interests: {
            0: "🎨 Arte digital",
            1: "📸 Fotografia",
            2: "🎼 Música",
            3: "🌺 Jardinagem",
          },
        },
        tahiry: {
          role: "Mobile Developer & DevOps",
          bio: "Arquiteto de soluções mobile e mestre dos pipelines de deployment, Tahiry garante que cada aplicação funcione perfeitamente, em qualquer lugar e o tempo todo.",
          quote: "Um app mobile perfeito é 90% otimização invisível.",
          experience: "3+ anos",
          interests: {
            0: "🎮 Gaming",
            1: "🚴‍♂️ Ciclismo",
            2: "🔧 Eletrônica",
            3: "🌊 Surfe",
          },
        },
        naina: {
          role: "Backend Developer & Data Engineer",
          bio: "Construtora de arquiteturas robustas e guardiã dos dados, Naina cria as fundações sólidas sobre as quais repousam nossas aplicações mais ambiciosas.",
          quote: "Os dados contam histórias, nós lhes damos uma voz.",
          experience: "4+ anos",
          interests: {
            0: "📊 Data Viz",
            1: "🧗‍♀️ Escalada",
            2: "🍳 Culinária",
            3: "📖 Ciências",
          },
        },
        faly: {
          role: "QA Engineer & Product Manager",
          bio: "Guardião da qualidade e orquestrador de projetos, Faly garante que cada entrega supere as expectativas e que cada processo seja otimizado.",
          quote: "A qualidade não é acaso, é resultado de atenção constante.",
          experience: "6+ anos",
          interests: {
            0: "⚽ Futebol",
            1: "🎭 Teatro",
            2: "🌍 Viagens",
            3: "📚 Gestão",
          },
        },
      },
    },
    contact: {
      badge: "Vamos falar sobre seu projeto",
      title: "Vamos transformar suas ideias em",
      titleHighlight: "realidade digital",
      subtitle:
        "Pronto para dar vida à sua visão? Entre em contato hoje para uma consulta gratuita. Nossa equipe está aqui para apoiá-lo em cada etapa de sua transformação digital.",
      info: {
        email: {
          title: "Email",
          description: "Resposta em 24h",
        },
        phone: {
          title: "Telefone",
          description: "Seg-Sex, 8h-18h",
        },
        address: {
          title: "Endereço",
          value: "Antananarivo, Madagascar",
          description: "Consultas por agendamento",
        },
        hours: {
          title: "Horários",
          value: "Seg-Sex: 8h-18h",
          description: "Sáb: 9h-13h",
        },
      },
      form: {
        title: "Vamos começar seu",
        titleHighlight: "projeto juntos",
        subtitle:
          "Compartilhe sua visão conosco e proporemos a melhor abordagem para concretizá-la.",
        labels: {
          name: "Nome completo",
          email: "Email",
          company: "Empresa",
          phone: "Telefone",
          service: "Serviço desejado",
          budget: "Orçamento estimado",
          timeline: "Prazo desejado",
          message: "Mensagem",
        },
        placeholders: {
          name: "Seu nome completo",
          email: "seu@email.com",
          company: "Nome da sua empresa",
          phone: "+261 34 12 345 67",
          service: "Escolher um serviço",
          budget: "Escolher um orçamento",
          timeline: "Ex: 3 meses, urgente, flexível...",
          message:
            "Descreva seu projeto, objetivos e expectativas em detalhes... Quanto mais você nos disser, melhor poderemos ajudá-lo!",
        },
        services: {
          webDev: "Desenvolvimento Web",
          mobile: "Aplicações Mobile",
          design: "Design & UX/UI",
          consulting: "Consultoria Tech",
          mvp: "Desenvolvimento MVP",
          other: "Outro",
        },
        budgets: {
          small: "< €5.000",
          medium: "€5.000 - €15.000",
          large: "€15.000 - €50.000",
          enterprise: "> €50.000",
          discuss: "A discutir",
        },
        messages: {
          success:
            "Sua mensagem foi enviada com sucesso! Responderemos em 24h.",
          error:
            "Ocorreu um erro. Tente novamente ou entre em contato diretamente.",
        },
        submitting: "Enviando...",
        submit: "Enviar mensagem",
      },
      whyUs: {
        title: "Por que escolher a ICHTUS IT?",
        consultation: {
          title: "Consulta gratuita",
          description:
            "Primeiro encontro sem compromisso para analisar suas necessidades",
        },
        support: {
          title: "Acompanhamento personalizado",
          description: "Uma equipe dedicada ao seu projeto do início ao fim",
        },
        response: {
          title: "Resposta rápida",
          description: "Retorno em no máximo 24h para todas as suas mensagens",
        },
        transparency: {
          title: "Transparência total",
          description:
            "Orçamento detalhado e acompanhamento do projeto em tempo real",
        },
      },
      cta: {
        title: "Pronto para começar?",
        subtitle: "Vamos discutir seu projeto hoje",
        description:
          "Nossa equipe é apaixonada por criar soluções digitais que fazem a diferença. Entre em contato para transformar suas ideias em sucesso!",
      },
    },
    modal: {
      header: {
        title: {
          start: "Vamos começar seu",
          project: "projeto juntos",
          together: "!",
        },
        subtitle:
          "Escolha seu método de contato preferido para iniciar esta aventura digital",
      },
      whatsapp: {
        quickContact: "Contato rápido",
        immediateResponse: "Resposta imediata",
        description: "Discussão instantânea para seu projeto",
        online: "Online",
        message:
          "Olá ICHTUS IT! 🚀 Gostaria de começar um projeto com vocês. Podemos discutir minhas necessidades e objetivos?",
      },
      form: {
        title: "Envie-nos uma mensagem",
        subtitle: "Descreva seu projeto em detalhes",
        placeholders: {
          name: "Seu nome *",
          email: "Seu email *",
          company: "Empresa",
          phone: "Telefone",
          message: "Descreva seu projeto em detalhes... *",
        },
        sending: "Enviando...",
        send: "Enviar mensagem",
        success:
          "Sua mensagem foi enviada com sucesso! Responderemos em até 24h.",
        error: "Ocorreu um erro. Tente novamente.",
      },
    },
    blog: {
      loading: "Carregando artigos...",
      badge: "Blog",
      title: "Nossos",
      titleHighlight: "Artigos",
      subtitle:
        "Descubra nossas últimas publicações, dicas e novidades de tecnologia.",
      all: "Todos",
      readArticle: "Ler artigo",
    },
  },
};

export const getTranslations = () => translations;

export const translate = (language: Language, key: string): string => {
  const keys = key.split(".");
  let value: any = translations[language];

  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = value[k];
    } else {
      // Fallback to French if key not found
      value = translations.fr;
      for (const fallbackKey of keys) {
        if (value && typeof value === "object" && fallbackKey in value) {
          value = value[fallbackKey];
        } else {
          return key; // Return the key itself if not found
        }
      }
      break;
    }
  }

  return typeof value === "string" ? value : key;
};

export const languageNames = {
  fr: "Français",
  en: "English",
  mg: "Malagasy",
  "pt-br": "Português (BR)",
};
