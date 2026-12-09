import Link from "next/link";
import { Card, Tags } from "@/components/ui";
import type { Mission } from "@/data/content";
import { asset, missionLabel } from "@/lib/site";

// Bandeau fin pour une mission sans vignette : la carte reste compacte, sans grand vide
function Banner({ mission: m }: { mission: Mission }) {
  const pro = m.type === "Pro";
  return (
    <div
      aria-hidden="true"
      className="relative flex h-28 w-full items-center overflow-hidden border-b border-white/10 bg-gradient-to-r from-violet/20 via-panel/60 to-teal/15 px-5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.08),transparent_60%)]" />
      <div className="relative flex items-center gap-4">
        <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-white/20 bg-white/[0.06] text-aqua">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {pro ? (
              // Mallette : mission en entreprise
              <>
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
              </>
            ) : (
              // Clé : projet personnel
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.8-.7-.7-2.8 2.5-2.5z" />
            )}
          </svg>
        </span>
        <span className="label-mono">{pro ? "Mission en entreprise" : "Projet personnel"}</span>
      </div>
    </div>
  );
}

// Carte d'une mission (accueil et page Missions) : vignette ou bandeau, titre, phrase de résumé
export default function MissionCard({ mission: m, detailed = false }: { mission: Mission; detailed?: boolean }) {
  return (
    <Link href={`/missions/${m.slug}/`} className="block h-full">
      <Card hover className="flex h-full flex-col overflow-hidden !p-0">
        {m.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element -- export statique, image déjà optimisée à l'envoi
          <img src={asset(m.thumbnail)} alt="" loading="lazy" className="h-28 w-full object-cover object-top" />
        ) : (
          <Banner mission={m} />
        )}
        <div className="flex flex-1 flex-col p-5">
          <p className="label-mono">
            {missionLabel(m)} · {m.year}
          </p>
          <h3 className="mt-2 text-lg font-semibold">{m.title}</h3>
          <p className="mt-1 text-sm text-soft">
            {m.location}
            {detailed && ` · ${m.period}`}
          </p>
          <p className={`mt-3 text-fg ${detailed ? "line-clamp-3" : "line-clamp-2 text-sm"}`}>{m.details.mission}</p>
          <Tags items={m.tags} />
          <p className="mt-auto pt-4 text-sm font-semibold text-aqua">Voir la fiche →</p>
        </div>
      </Card>
    </Link>
  );
}
