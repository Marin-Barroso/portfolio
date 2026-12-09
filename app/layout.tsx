import type { Metadata } from "next";
import { Sora, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Marin Barroso – Technicien R&D mécanique",
    template: "%s – Marin Barroso",
  },
  description: "Portfolio de Marin Barroso, étudiant en Bachelor Sciences & Ingénierie spécialité Mécanique-production à Arts et Métiers Bordeaux.",
  keywords: ["technicien R&D mécanique", "amélioration continue", "mécanique automobile", "Arts et Métiers", "CAO", "SolidWorks", "CATIA", "soudure", "restauration moto"],
  authors: [{ name: "Marin Barroso" }],
  openGraph: {
    title: "Marin Barroso – Technicien R&D mécanique",
    description: "Portfolio de Marin Barroso, technicien R&D mécanique, étudiant à Arts et Métiers Bordeaux",
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Portfolio de Marin Barroso",
    // Image affichée quand le lien est partagé (LinkedIn, WhatsApp…) : 1200 × 630, modèle A choisi par Marin
    images: [{ url: `${SITE_URL}og-image.jpg`, width: 1200, height: 630, alt: "Marin Barroso, technicien R&D mécanique" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}og-image.jpg`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
