import { content } from "@/data/content";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Adresse publique du site (sitemap, robots, PDF)
export const SITE_URL = "https://marin-barroso.github.io/portfolio/";

// Chemin d'un fichier de public/ (images envoyées depuis l'admin) avec le basePath
export const asset = (path: string) => `${BASE_PATH}${path}`;

// next/link ajoute le basePath tout seul, mais pas un <a download> vers un fichier de public/
export const PDF_URL = `${BASE_PATH}/portfolio-marin-barroso.pdf`;
export const PDF_NAME = "Portfolio-Marin-Barroso.pdf";
export const PLAQUETTE_URL = `${BASE_PATH}/plaquette-bachelor-mecanique-production.pdf`;

// Les projets sans contenu restent hors ligne tant qu'ils ne sont pas remplis
export const PROJECTS = content.projects.filter((p) => p.items.length > 0);

export type NavItem = { label: string; href: string };
// footer remplace items dans le plan du site quand la liste complète serait trop longue
export type NavSection = { label: string; href: string; items?: NavItem[]; footer?: NavItem[]; inHeader?: false };

export const NAV: NavSection[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Parcours",
    href: "/parcours/formation/",
    items: [
      { label: "Formation", href: "/parcours/formation/" },
      { label: "Stages et expériences", href: "/parcours/experiences/" },
      { label: "Alternance 2026-2027", href: "/parcours/alternance/" }
    ]
  },
  {
    label: "Missions",
    href: "/missions/",
    footer: [
      { label: "Toutes les missions", href: "/missions/" },
      { label: "Missions perso", href: "/missions/#perso" },
      { label: "Missions pro", href: "/missions/#pro" }
    ],
    items: [
      { label: "Toutes les missions", href: "/missions/" },
      ...content.missions.map((m) => ({ label: m.title, href: `/missions/${m.slug}/` }))
    ]
  },
  {
    label: "Compétences",
    href: "/competences/",
    // Menu du haut : la liste complète, puis chaque compétence mobilisée dans au moins une mission
    items: [
      { label: "Toutes les compétences", href: "/competences/" },
      ...content.skills.technical
        .filter((s) => s.missions.some((slug) => content.missions.some((m) => m.slug === slug)))
        .map((s) => ({ label: s.name, href: `/competences/#${skillAnchor(s.name)}` }))
    ],
    // Pied de page : les rubriques, puis la liste complète de toutes les compétences
    footer: [
      ...content.skillCategories.map((c) => ({ label: c.title, href: `/competences/${c.slug}/` })),
      { label: "Liste détaillée", href: "/competences/" }
    ]
  },
  {
    label: "Projets perso",
    // Retiré du menu du haut à la demande de Marin, reste dans le plan du site en pied de page
    inHeader: false,
    href: `/projets/${PROJECTS[0].slug}/`,
    items: PROJECTS.map((p) => ({ label: p.title, href: `/projets/${p.slug}/` }))
  },
  { label: "Plaquette de formation", href: "/plaquette-formation/" },
  {
    label: "Contact",
    href: "/contact/",
    items: [
      { label: "Me contacter", href: "/contact/" },
      { label: "Mon CV", href: "/contact/cv/" },
      { label: "Liens", href: "/contact/liens/" }
    ]
  }
];

// Ancre d'une compétence sur la page /competences/ (« Conformité juridique et RGPD » -> « conformite-juridique-et-rgpd »)
export function skillAnchor(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function sameRoute(a: string, b: string) {
  const norm = (p: string) => p.replace(/\/+$/, "") || "/";
  return norm(a) === norm(b);
}
