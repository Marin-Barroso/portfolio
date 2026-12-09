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

// Numéro d'une mission dans son groupe (pro et perso sont numérotées séparément, de la plus récente à la plus ancienne)
export function missionNumber(m: { slug: string; type: string }) {
  return content.missions.filter((x) => x.type === m.type).findIndex((x) => x.slug === m.slug) + 1;
}
// « Mission pro 2 », « Mission perso 1 »
export function missionLabel(m: { slug: string; type: string }) {
  return `Mission ${m.type === "Pro" ? "pro" : "perso"} ${missionNumber(m)}`;
}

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
      { label: "Alternance 2026-2027", href: "/parcours/alternance/" },
      { label: "Plaquette de formation", href: "/plaquette-formation/" }
    ]
  },
  {
    label: "Missions",
    href: "/missions/",
    footer: [
      { label: "Toutes les missions", href: "/missions/" },
      { label: "Missions pro", href: "/missions/#pro" },
      { label: "Missions perso", href: "/missions/#perso" }
    ],
    items: [
      { label: "Toutes les missions", href: "/missions/" },
      ...[...content.missions].sort((a, b) => (a.type === b.type ? 0 : a.type === "Pro" ? -1 : 1)).map((m) => ({ label: m.title, href: `/missions/${m.slug}/` }))
    ]
  },
  {
    label: "Compétences",
    href: "/competences/",
    // Menu du haut : la liste complète triée par catégorie, puis chaque catégorie
    items: [
      { label: "Voir toutes les compétences", href: "/competences/" },
      ...content.skillCategories.map((c) => ({ label: c.title, href: `/competences/${c.slug}/` }))
    ],
    // Pied de page : les rubriques, puis la liste complète de toutes les compétences
    footer: [
      ...content.skillCategories.map((c) => ({ label: c.title, href: `/competences/${c.slug}/` })),
      { label: "Liste détaillée", href: "/competences/" }
    ]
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
