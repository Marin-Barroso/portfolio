import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/site";

// La rubrique « Projets perso » a été fusionnée avec « Missions perso » :
// les anciennes adresses restent valides et renvoient vers la page Missions.
const OLD_SLUGS = ["moto-50", "applications"];

export function generateStaticParams() {
  return OLD_SLUGS.map((slug) => ({ slug }));
}

export const metadata: Metadata = { title: "Missions perso", robots: { index: false } };

export default function ProjetRedirect() {
  const target = asset("/missions/#perso");
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="text-lg text-soft">
        Mes projets personnels sont maintenant dans{" "}
        <Link href="/missions/#perso" className="text-aqua underline underline-offset-4">
          Missions perso
        </Link>
        .
      </p>
    </div>
  );
}
