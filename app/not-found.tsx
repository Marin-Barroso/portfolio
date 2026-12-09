import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

// Page 404 (out/404.html), servie par GitHub Pages pour toute adresse inconnue du site
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="contenu" className="flex flex-1 items-center">
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <p className="label-mono mb-4">Erreur 404</p>
          <h1 className="text-gradient mb-4 text-5xl font-extrabold tracking-tight sm:text-7xl">Pièce introuvable.</h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-soft">
            Cette page n&apos;existe pas ou a changé d&apos;adresse. Le reste du portfolio, lui, est bien en place.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-neon">
              Retour à l&apos;accueil
            </Link>
            <Link href="/missions/" className="btn-ghost">
              Voir mes missions
            </Link>
            <Link href="/contact/" className="btn-ghost">
              Me contacter
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
