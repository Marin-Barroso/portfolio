import Link from "next/link";
import { content } from "@/data/content";
import { NAV, PDF_NAME, PDF_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/15">
      {/* Téléphone : pied de page court (PDF + 4 raccourcis) ; le plan du site complet reste dans le menu */}
      <div className="grid gap-4 px-4 py-8 md:hidden">
        <a href={PDF_URL} download={PDF_NAME} className="btn-neon justify-center">
          <span aria-hidden="true">⬇</span> Télécharger le portfolio PDF
        </a>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/missions/" className="btn-ghost justify-center !px-3 !py-2.5 text-sm">
            Missions
          </Link>
          <Link href="/contact/cv/" className="btn-ghost justify-center !px-3 !py-2.5 text-sm">
            Mon CV
          </Link>
          <Link href="/contact/" className="btn-ghost justify-center !px-3 !py-2.5 text-sm">
            Me contacter
          </Link>
          <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center !px-3 !py-2.5 text-sm">
            LinkedIn
          </a>
        </div>
      </div>
      {/* Ordinateur et tablette : plan du site */}
      <div className="mx-auto hidden max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid md:grid-cols-3 lg:grid-cols-5">
        <div>
          <p className="mb-3 font-extrabold">Portfolio PDF</p>
          <a href={PDF_URL} download={PDF_NAME} className="btn-neon !px-4 !py-2 text-sm">
            <span aria-hidden="true">⬇</span> Télécharger le PDF
          </a>
        </div>
        {NAV.filter((s) => s.href !== "/" && (s.items || !NAV.some((o) => o.items?.some((it) => it.href === s.href)))).map((s) => (
          <div key={s.label}>
            <p className="mb-2 font-extrabold">{s.label}</p>
            <ul className="grid gap-1 text-sm">
              {(s.footer ?? s.items ?? [{ label: s.label, href: s.href }]).map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="text-soft hover:text-white">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-sm text-soft">
        © {new Date().getFullYear()} Marin Barroso · {content.contact.email} ·{" "}
        <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
          LinkedIn
        </a>
      </p>
    </footer>
  );
}
