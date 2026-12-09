import type { Metadata } from "next";
import Link from "next/link";
import MissionCard from "@/components/MissionCard";
import { Card, KeyValues, PageShell } from "@/components/ui";
import { content } from "@/data/content";

export const metadata: Metadata = {
  title: "Alternance 2026-2027",
  description:
    "Mon alternance 2026-2027 chez Proditec (Pessac) en contrat d'apprentissage, poste de technicien R&D mécanique, en 3e année de Bachelor Sciences et Ingénierie à Arts et Métiers Bordeaux.",
};

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const day = (iso: string) => new Date(`${iso}T12:00:00Z`).getTime();
const short = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};

export default function AlternancePage() {
  const { alternance, missions } = content;
  const cal = alternance.calendar;
  // Fiches mission réalisées pendant l'alternance (entreprise d'alternance)
  const done = missions.filter((m) => m.type === "Pro" && m.location.includes("Proditec"));

  return (
    <PageShell crumbs={[{ label: "Parcours" }, { label: "Alternance 2026-2027" }]} title="Alternance 2026-2027" intro={alternance.intro}>
      <Card>
        <p className="label-mono mb-4">En bref</p>
        <KeyValues rows={alternance.details} />
      </Card>

      <h2 className="mb-4 mt-10 text-xl font-extrabold">Calendrier école / entreprise</h2>
      <Card>
        {/* Frise proportionnelle à la durée de chaque période */}
        <div className="flex h-10 w-full overflow-hidden rounded-xl" role="img" aria-label="Frise des périodes en entreprise et à l'école, de novembre 2026 à juillet 2027">
          {cal.map((p) => (
            <div
              key={p.start}
              title={`${p.type} : ${short(p.start)} – ${short(p.end)}`}
              style={{ flexGrow: (day(p.end) - day(p.start)) / 86400000 + 1, flexBasis: 0 }}
              className={`border-r-2 border-ink last:border-r-0 ${p.type === "École" ? "bg-lilac/80" : "bg-teal/70"}`}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-soft">
          <span>nov. 2026</span>
          <span>juil. 2027</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-fg">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-teal/70" aria-hidden="true" /> En entreprise
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-lilac/80" aria-hidden="true" /> À l&apos;école
          </span>
        </div>
        <ol className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {cal.map((p) => (
            <li key={p.start} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
              <span className={`font-semibold ${p.type === "École" ? "text-lilac" : "text-aqua"}`}>{p.type}</span>
              <span className="block text-soft">
                {short(p.start)} – {short(p.end)} {p.end.slice(0, 4)}
              </span>
            </li>
          ))}
        </ol>
      </Card>

      {done.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 text-xl font-extrabold">Réalisé pendant l&apos;alternance</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {done.map((m) => (
              <MissionCard key={m.slug} mission={m} />
            ))}
          </div>
        </>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/contact/" className="btn-neon">
          Me contacter
        </Link>
        <Link href="/contact/cv/" className="btn-ghost">
          Voir mon CV
        </Link>
        <Link href="/plaquette-formation/" className="btn-ghost">
          Voir la plaquette de formation →
        </Link>
      </div>
    </PageShell>
  );
}
