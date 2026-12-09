import missionsData from "./missions.json";
import parcoursData from "./parcours.json";
import skillsData from "./skills.json";

// Photos, vignette et résultat chiffré sont facultatifs : une mission sans eux n'a pas ces champs dans le JSON
export type MissionPhoto = { image: string; caption?: string };
// Le contexte (details.context) est lui aussi facultatif : affiché sur la fiche du site, pas dans le PDF
type MissionData = (typeof missionsData.missions)[number];
export type Mission = Omit<MissionData, "details"> & {
  details: MissionData["details"] & { context?: string };
  photos?: MissionPhoto[];
  thumbnail?: string;
  result?: string;
  // Lien facultatif vers le site du projet (affiché sur la fiche du site et dans le PDF)
  link?: string;
};

// Missions publiées, de la plus récente à la plus ancienne (date de début AAAA-MM saisie dans l'admin).
// Le tri est stable : à date égale, l'ordre de l'admin est conservé.
const missions = (missionsData.missions as Mission[])
  .filter((m) => !m.draft)
  .sort((a, b) => b.start.localeCompare(a.start));

// Missions, compétences et parcours sont dans des fichiers JSON modifiables depuis /admin
export const content = {
  missions,
  skills: skillsData,
  timeline: parcoursData,

  hero: {
    name: "MARIN BARROSO",
    subtitle: "Technicien R&D mécanique · conception, fabrication, amélioration continue",
    tagline: "Étudiant en 3e année de Bachelor en Sciences et Ingénierie – Arts et Métiers Bordeaux",
    badge: "En alternance 2026-2027 chez Proditec – contrat d'apprentissage",
    buttons: {
      missions: "Voir mes missions",
      contact: "Me contacter"
    },
    quickStats: [
      { label: "Missions détaillées", value: String(missionsData.missions.length) },
      { label: "Stages en garage et job saisonnier en atelier", value: "2 + 1" },
      { label: "Jiu-Jitsu brésilien", value: "2 ans" },
      { label: "Accordéon", value: "15 ans" }
    ]
  },

  competenceTable: [
    {
      activity: "Mécanique automobile",
      savoir: "Fonctionnement d'un véhicule léger à quatre roues",
      savoirFaire: "Méthodologie de recherche de panne, entretien, révision et rapport client",
      savoirEtre: "Comportement à adopter en garage"
    },
    {
      activity: "Mécanique moto",
      savoir: "Fonctionnement d'un moteur à combustion interne",
      savoirFaire: "Réparer et entretenir un véhicule",
      savoirEtre: "Contrôle des émotions"
    },
    {
      activity: "Championnat de natation",
      savoir: "Technique de nage",
      savoirFaire: "Mise en pratique des techniques",
      savoirEtre: "Esprit sportif et concentration"
    },
    {
      activity: "Projet d'étude",
      savoir: "Fabrication, conception, gestion de projet",
      savoirFaire: "Fabrication, test, préparation et gestion d'une équipe",
      savoirEtre: "Comportement pour le bon fonctionnement d'une équipe"
    }
  ],

  about: {
    text: "Passionné par les sports mécaniques et la technologie depuis l'enfance, je combine une formation théorique solide avec une pratique concrète en atelier. Rigoureux et méthodique, je me suis formé à la mécanique automobile et moto à travers des stages professionnels et des projets personnels. Mon objectif est d'évoluer en R&D mécanique, de la conception à l'amélioration continue, en mettant à profit mes compétences techniques et mon goût pour le travail d'équipe. À l'aise aussi bien en atelier qu'au bureau, je poursuis ma 3e année de Bachelor en alternance pour acquérir de l'expérience en entreprise.",
    interests: [
      "Mécanique automobile",
      "Jiu-Jitsu brésilien (2 ans)",
      "Accordéon (15 ans)",
      "Bénévolat (musicien dans un orchestre lors de représentations)"
    ],
    image: "/images/marin.png"
  },

  contact: {
    email: "marin.barroso@ensam.eu",
    phone: "07 67 46 70 70",
    phoneInternational: "+33767467070",
    city: "Villenave d'Ornon",
    license: "Permis B et AM, véhiculé",
    cvButton: "Télécharger mon CV",
    contactButton: "M'écrire",
    cvFile: "/cv-marin-barroso.pdf",
    linkedin: "https://www.linkedin.com/in/marin-barroso-35ab832a5/",
    emailSubject: "Contact – Portfolio de Marin Barroso",
    emailBody: "Bonjour Marin, j'ai découvert votre portfolio et je souhaiterais échanger avec vous au sujet de…",
    whatsappMessage: "Bonjour Marin, j'ai découvert votre portfolio et je souhaiterais échanger avec vous au sujet d'une opportunité."
  },

  // Alternance : infos tirées du contrat d'apprentissage et du calendrier de l'école (jamais le salaire ni les données personnelles)
  alternance: {
    intro:
      "Ma 3e année de Bachelor se déroule en contrat d'apprentissage chez Proditec, à Pessac, une entreprise qui conçoit et fabrique des machines d'inspection automatique par vision, pour l'industrie pharmaceutique (comprimés) et pour la monnaie (pièces).",
    details: [
      { label: "Entreprise", value: "Proditec, Pessac (33)" },
      { label: "Poste", value: "Technicien R&D mécanique" },
      { label: "Tuteur", value: "Responsable des développements vision" },
      { label: "Contrat", value: "Contrat d'apprentissage, 35 h par semaine" },
      { label: "Période", value: "Du 4 novembre 2026 au 29 octobre 2027" },
      { label: "Rythme", value: "Environ 4/5 du temps en entreprise : 31 semaines en entreprise et 7 semaines à l'école jusqu'à fin juillet 2027" },
      { label: "Formation", value: "Bachelor en Sciences et Ingénierie, génie mécanique et production (grade de licence), Arts et Métiers Bordeaux-Talence, CFA AMTalents" }
    ],
    // Calendrier d'alternance 2026-2027 de l'école, à partir du début du contrat
    calendar: [
      { type: "Entreprise", start: "2026-11-04", end: "2027-01-15" },
      { type: "École", start: "2027-01-18", end: "2027-02-05" },
      { type: "Entreprise", start: "2027-02-08", end: "2027-02-26" },
      { type: "École", start: "2027-03-01", end: "2027-03-19" },
      { type: "Entreprise", start: "2027-03-22", end: "2027-06-11" },
      { type: "École", start: "2027-06-14", end: "2027-06-18" },
      { type: "Entreprise", start: "2027-06-21", end: "2027-07-31" }
    ]
  },

  // Rubriques « Compétences » : chaque compétence de skills.json porte le slug de sa catégorie
  skillCategories: [
    {
      slug: "cao",
      title: "CAO et conception",
      intro: "Modélisation de pièces et d'ensembles, découverte en Fablab puis pratique en études."
    },
    {
      slug: "fabrication",
      title: "Fabrication",
      intro: "Soudure en production et usinage, en atelier professionnel et en école."
    },
    {
      slug: "mecanique-electricite",
      title: "Mécanique et électricité",
      intro: "Entretien, diagnostic et restauration sur voiture et cyclomoteur."
    },
    {
      slug: "langues-savoir-etre",
      title: "Langues et savoir-être",
      intro: "Ce qui ne se voit pas sur un plan : langues, organisation et relation client."
    }
  ],

  links: [
    { label: "Email", value: "marin.barroso@ensam.eu", href: "mailto:marin.barroso@ensam.eu" },
    { label: "Téléphone", value: "07 67 46 70 70", href: "tel:+33767467070" },
    { label: "LinkedIn", value: "Marin Barroso", href: "https://www.linkedin.com/in/marin-barroso-35ab832a5/" },
    { label: "GitHub", value: "Marin-Barroso", href: "https://github.com/Marin-Barroso" },
    { label: "VerdiCar", value: "verdicar.netlify.app", href: "https://verdicar.netlify.app" }
  ],

  // Synthèse du syllabus du Bachelor de Technologie (Arts et Métiers)
  formation: {
    years: [
      {
        year: "1re année",
        title: "Les bases de l'ingénieur",
        text: "Mathématiques, mécanique du point, électricité, premiers programmes en Python et Arduino. En atelier : lecture de plans, dessin technique, schémas cinématiques et réalisation de pièces simples par enlèvement de matière, en sécurité. Stage exécutant de 4 semaines.",
      },
      {
        year: "2e année",
        title: "Concevoir et industrialiser",
        text: "Analyse fonctionnelle et cahier des charges, modélisation de mécanismes, choix et dimensionnement de solutions technologiques. Matériaux, énergétique, préparation de la fabrication (gamme d'usinage, fabrication additive) et métrologie. Stage technicien de 12 semaines.",
      },
      {
        year: "3e année",
        title: "Piloter en entreprise",
        text: "Lean manufacturing, conduite et gestion de projet, ouverture scientifique et semaines thématiques. L'année se déroule en alternance entre l'école et l'entreprise.",
      },
    ],
    pillars: [
      { title: "Concevoir", text: "CAO, modélisation de systèmes et partage de données dans un environnement PLM." },
      { title: "Réaliser", text: "Usinage, fabrication additive, avant-projets et gammes de fabrication." },
      { title: "Contrôler", text: "Spécifications géométriques, gammes de contrôle, capabilité et cartes de contrôle." },
      { title: "Organiser", text: "Lean, gestion de projet, management et communication, anglais sur les trois ans." },
    ],
  }
};
