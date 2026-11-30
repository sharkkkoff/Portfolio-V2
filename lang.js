/* Bouton de langue FR / EN
   Le site est écrit en français. Ce script remplace les textes par leur
   traduction anglaise (dictionnaire ci-dessous) et mémorise le choix. */
(function () {
  "use strict";

  // Texte français (espaces normalisés) -> texte anglais
  var EN = {
    // Navigation & commun
    "Accueil": "Home",
    "Projets": "Projects",
    "Compétences": "Skills",
    "Contact": "Contact",
    "Elyes — Accueil": "Elyes — Home",
    "Navigation principale": "Main navigation",
    "Prendre contact ↗": "Get in touch ↗",

    // Titres d'onglet
    "Elyes Ben Miled — Portfolio": "Elyes Ben Miled — Portfolio",
    "Projets — Elyes Ben Miled": "Projects — Elyes Ben Miled",
    "Compétences — Elyes Ben Miled": "Skills — Elyes Ben Miled",
    "Contact — Elyes Ben Miled": "Contact — Elyes Ben Miled",

    // Meta descriptions
    "Portfolio d’Elyes Ben Miled, étudiant en BUT Réseaux & Télécommunications à l’IUT de Béziers. Projets en développement logiciel, réseaux, systèmes et hardware.":
      "Portfolio of Elyes Ben Miled, Networks & Telecommunications student at Béziers's University Institute of Technology. Projects in software development, networks, systems and hardware.",
    "Projets personnels et réalisations techniques d’Elyes Ben Miled.":
      "Personal projects and technical work by Elyes Ben Miled.",
    "Présentation de Shark Gaming Hub, application desktop développée par Elyes Ben Miled.":
      "Overview of Shark Gaming Hub, a desktop application developed by Elyes Ben Miled.",
    "Compétences et domaines d’apprentissage d’Elyes Ben Miled en développement, réseaux, systèmes et hardware.":
      "Skills and learning areas of Elyes Ben Miled in development, networks, systems and hardware.",
    "Contacter Elyes Ben Miled pour échanger autour d’un projet ou d’une opportunité.":
      "Contact Elyes Ben Miled to talk about a project or an opportunity.",

    // Accueil
    "Étudiant en BUT Réseaux & Télécommunications": "Networks & Telecommunications student (BUT)",
    "Réseaux, développement logiciel": "Networks, software development",
    "systèmes": "systems",
    "Actuellement en première année de BUT Réseaux & Télécommunications à l’IUT de Béziers, je m’intéresse au développement, aux systèmes et au fonctionnement des réseaux. Je réalise des projets personnels pour apprendre, expérimenter et créer des outils concrets.":
      "Currently in my first year of a BUT in Networks & Telecommunications at Béziers's University Institute of Technology, I’m interested in development, systems and how networks work. I build personal projects to learn, experiment and create practical tools.",
    "Découvrir mes projets": "Explore my projects",
    "Me contacter": "Contact me",
    "Développement": "Development",
    "Réseaux & Linux": "Networks & Linux",
    "Hardware": "Hardware",
    "Portrait d’Elyes Ben Miled": "Portrait of Elyes Ben Miled",
    "Étudiant · Créateur de projets": "Student · Project builder",
    "Toujours en apprentissage": "Always learning",
    "CE QUI M’INTÉRESSE": "WHAT I’M INTO",
    "Des domaines complémentaires": "Complementary fields",
    "Applications web et desktop, scripts, API et automatisation.": "Web and desktop apps, scripts, APIs and automation.",
    "Réseaux & systèmes": "Networks & systems",
    "Protocoles réseau, Linux, ligne de commande et administration système.": "Network protocols, Linux, command line and system administration.",
    "Montage, diagnostic et optimisation de configurations PC.": "Building, troubleshooting and tuning PC setups.",
    "SÉLECTION": "SELECTION",
    "Quelques projets": "A few projects",
    "Tous les projets": "All projects",
    "Logo Shark Gaming Hub": "Shark Gaming Hub logo",
    "APPLICATION DESKTOP": "DESKTOP APPLICATION",
    "Un launcher personnel pour centraliser le lancement et le téléchargement de contenus, avec une interface pensée pour rester simple à utiliser.":
      "A personal launcher that brings launching and downloading content into one place, with an interface designed to stay simple to use.",
    "Découvrir le projet": "Explore the project",
    "Conçu avec soin, en HTML & CSS.": "Carefully crafted in HTML & CSS.",

    // Projets
    "CE QUE JE CONSTRUIS": "WHAT I BUILD",
    "Mes projets": "My projects",
    "Des projets personnels et des réalisations techniques autour du développement, des systèmes et du matériel informatique.":
      "Personal projects and technical work around development, systems and computer hardware.",
    "01 / APPLICATION DESKTOP": "01 / DESKTOP APPLICATION",
    "Un launcher desktop personnel qui rassemble plusieurs fonctions de gestion et de lancement de contenus dans une seule interface.":
      "A personal desktop launcher that combines several content management and launch features in a single interface.",
    "Voir le détail du projet": "See project details",
    "Application web & API": "Web app & API",
    "Un projet associant une interface web à un backend en C++, avec une API JSON et un système de distribution directe de fichiers.":
      "A project combining a web interface with a C++ backend, a JSON API and a direct file distribution system.",
    "03 / ROBOTIQUE": "03 / ROBOTICS",
    "Robot autonome — RoboCup Junior": "Autonomous robot — RoboCup Junior",
    "Participation à un projet de robot capable de suivre une ligne, détecter des obstacles et réagir à son environnement.":
      "Took part in building a robot able to follow a line, detect obstacles and react to its environment.",
    "Capteurs": "Sensors",
    "Montage & maintenance PC": "PC building & maintenance",
    "Montage de configurations, diagnostic de problèmes matériels et logiciels, réglages BIOS et optimisation du refroidissement.":
      "Building setups, troubleshooting hardware and software issues, BIOS tuning and cooling optimization.",
    "05 / EXPÉRIENCE": "05 / EXPERIENCE",
    "Olympiades des métiers": "WorldSkills competition (Olympiades des métiers)",
    "Une expérience de compétition technique qui m’a permis de travailler la rigueur, la précision et la gestion du temps.":
      "A technical competition experience that helped me build rigor, precision and time management.",
    "Projets personnels & réalisations": "Personal projects & work",

    // Shark Hub
    "PROJET PERSONNEL · APPLICATION DESKTOP": "PERSONAL PROJECT · DESKTOP APPLICATION",
    "Un launcher que je développe pour regrouper le lancement et le téléchargement de contenus dans une interface unique, avec une attention particulière portée à l’expérience d’utilisation.":
      "A launcher I’m developing to bring launching and downloading content into a single interface, with special attention to the user experience.",
    "Logo néon Shark Gaming Hub": "Shark Gaming Hub neon logo",
    "L’IDÉE DE DÉPART": "THE STARTING IDEA",
    "Un outil fait pour répondre à un besoin": "A tool built to meet a need",
    "Je voulais créer mon propre environnement pour retrouver et lancer différents contenus sans multiplier les outils. Shark Gaming Hub est donc un projet évolutif, construit autour d’une interface claire et de fonctions que je peux faire évoluer au fil du développement.":
      "I wanted to create my own environment to find and launch different content without juggling multiple tools. Shark Gaming Hub is an evolving project, built around a clean interface and features I can grow over time.",
    "Le projet repose sur Electron et les technologies web. Il est conçu pour être distribué sous forme de build portable pour Windows.":
      "The project is built on Electron and web technologies. It’s designed to ship as a portable Windows build.",
    "FONCTIONNALITÉS": "FEATURES",
    "Ce que le launcher regroupe": "What the launcher brings together",
    "Téléchargements": "Downloads",
    "Récupération de fichiers depuis des sources distantes, avec une logique de gestion des téléchargements.":
      "Fetching files from remote sources, with download management logic.",
    "Lancement": "Launching",
    "Gestion de paramètres de lancement pour adapter le démarrage des éléments intégrés.":
      "Launch settings to customize how built-in items start.",
    "Catalogue": "Catalog",
    "Affichage de contenus avec leurs visuels et descriptions pour faciliter leur identification.":
      "Content displayed with artwork and descriptions to make it easy to identify.",
    "Données locales": "Local data",
    "Stockage local pour conserver certaines informations et préférences de l’application.":
      "Local storage to keep some app information and preferences.",
    "ENVIRONNEMENT TECHNIQUE": "TECH ENVIRONMENT",
    "Les technologies utilisées": "Technologies used",
    "Application desktop et intégration avec l’environnement local": "Desktop app and integration with the local environment",
    "Logique de l’application et interactions": "App logic and interactions",
    "Structure et interface utilisateur": "Structure and user interface",
    "Environnement JavaScript et création du build portable": "JavaScript runtime and portable build creation",
    "LA SUITE": "WHAT’S NEXT",
    "Un projet qui continue d’évoluer": "A project that keeps evolving",
    "Je continue à améliorer les fonctionnalités, la gestion des téléchargements et l’interface au fil de mes expérimentations.":
      "I keep improving the features, download management and interface as I experiment.",
    "Retour aux projets": "Back to projects",

    // Compétences
    "TECHNIQUE & APPRENTISSAGE": "TECHNICAL & LEARNING",
    "Mes compétences": "My skills",
    "Des compétences développées à travers mes projets personnels, ma pratique et ma formation en BUT Réseaux & Télécommunications.":
      "Skills developed through my personal projects, hands-on practice and my Networks & Telecommunications degree (BUT).",
    "Création d’interfaces, développement de fonctionnalités et expérimentation autour des applications.":
      "Building interfaces, developing features and experimenting with applications.",
    "Python — bases": "Python — basics",
    "Systèmes & outils": "Systems & tools",
    "Utilisation d’environnements de développement et de systèmes pour travailler sur mes projets.":
      "Using development environments and systems to work on my projects.",
    "Réseaux & télécommunications": "Networks & telecommunications",
    "Notions étudiées et travaillées dans le cadre de ma première année de BUT R&T.":
      "Concepts studied and practiced during my first year of the BUT R&T.",
    "Modèle TCP/IP": "TCP/IP model",
    "Adressage IP": "IP addressing",
    "Protocoles réseau": "Network protocols",
    "Services réseau": "Network services",
    "En cours d’acquisition dans le cadre de la formation": "Currently being learned as part of my studies",
    "Matériel informatique": "Computer hardware",
    "Montage et entretien de PC, recherche de pannes et réglages pour améliorer le fonctionnement d’une configuration.":
      "Building and maintaining PCs, troubleshooting and tuning to improve how a setup runs.",
    "Montage PC": "PC building",
    "Diagnostic": "Troubleshooting",
    "Refroidissement": "Cooling",
    "FORMATION ACTUELLE": "CURRENT STUDIES",
    "BUT Réseaux & Télécommunications": "BUT Networks & Telecommunications",
    "IUT de Béziers · Première année": "Béziers's University Institute of Technology · First year",
    "En formation": "Studying",
    "Compétences en évolution": "Skills in progress",

    // Contact
    "ENTRONS EN CONTACT": "LET’S GET IN TOUCH",
    "On échange": "Let’s talk",
    "?": "?", // en anglais, pas d’espace avant le point d’interrogation
    "Pour discuter d’un projet, d’une idée technique, d’une collaboration ou d’une opportunité, tu peux me retrouver ici.":
      "To discuss a project, a technical idea, a collaboration or an opportunity, you can find me here.",
    "Écrivez-moi": "Write to me",
    "Envoyer un email": "Send an email",
    "Retrouvez mes projets": "Find my projects",
    "Voir mon profil GitHub": "View my GitHub profile",
    "Retrouvez mon profil": "Find my profile",
    "Voir mon profil Linkedin": "View my LinkedIn profile",
    "Merci pour ta visite.": "Thanks for visiting.",
    "Retour à l’accueil ↑": "Back to home ↑"
  };

  var STORAGE_KEY = "lang";
  var ATTRS = ["alt", "aria-label", "title"];
  var textNodes = [];   // { node, fr, lead, trail }
  var attrItems = [];   // { el, attr, fr }
  var metaDesc = document.querySelector('meta[name="description"]');
  var metaFr = metaDesc ? metaDesc.getAttribute("content") : null;
  var titleFr = document.title;

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var key = norm(n.nodeValue);
      if (key && EN.hasOwnProperty(key)) {
        var m = n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);
        var lead = key === "?" ? "" : m[1];
        textNodes.push({ node: n, fr: n.nodeValue, key: key, lead: lead, trail: m[2] });
      }
    }
    ATTRS.forEach(function (attr) {
      document.querySelectorAll("[" + attr + "]").forEach(function (el) {
        var v = el.getAttribute(attr);
        if (EN.hasOwnProperty(norm(v))) attrItems.push({ el: el, attr: attr, fr: v });
      });
    });
  }

  function apply(lang) {
    var en = lang === "en";
    textNodes.forEach(function (t) {
      t.node.nodeValue = en ? t.lead + EN[t.key] + t.trail : t.fr;
    });
    attrItems.forEach(function (a) {
      a.el.setAttribute(a.attr, en ? EN[norm(a.fr)] : a.fr);
    });
    if (metaDesc && metaFr && EN[norm(metaFr)]) metaDesc.setAttribute("content", en ? EN[norm(metaFr)] : metaFr);
    if (EN[titleFr]) document.title = en ? EN[titleFr] : titleFr;
    document.documentElement.lang = lang;

    if (button) {
      button.querySelector('[data-l="fr"]').classList.toggle("on", !en);
      button.querySelector('[data-l="en"]').classList.toggle("on", en);
      button.setAttribute("aria-label", en ? "Passer le site en français" : "Switch site to English");
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  var button = null;

  function init() {
    collect();

    button = document.createElement("button");
    button.type = "button";
    button.className = "lang-toggle";
    button.innerHTML = '<span data-l="fr">FR</span><span class="lang-sep" aria-hidden="true">/</span><span data-l="en">EN</span>';
    button.addEventListener("click", function () {
      apply(document.documentElement.lang === "en" ? "fr" : "en");
    });
    var navbar = document.querySelector(".navbar");
    if (navbar) navbar.appendChild(button);

    var saved = "fr";
    try { saved = localStorage.getItem(STORAGE_KEY) || "fr"; } catch (e) {}
    apply(saved === "en" ? "en" : "fr");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
