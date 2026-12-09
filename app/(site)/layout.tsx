import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Lien d'évitement : visible seulement au clavier (touche Tab), il saute le menu */}
      <a
        href="#contenu"
        className="sr-only z-50 whitespace-nowrap rounded-full bg-aqua px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="flex-1 scroll-mt-20 focus:outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
