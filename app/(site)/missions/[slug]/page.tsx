import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, KeyValues, PageShell, Tags } from "@/components/ui";
import { content } from "@/data/content";
import { asset, missionLabel } from "@/lib/site";
import Gallery from "@/components/Gallery";

export function generateStaticParams() {
  return content.missions.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = content.missions.find((x) => x.slug === slug);
  // Description propre à la fiche (Google, aperçu de partage) : la phrase de mission
  return { title: m?.title, description: m?.details.mission };
}

export default async function MissionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = content.missions.findIndex((m) => m.slug === slug);
  if (index === -1) notFound();
  const m = content.missions[index];
  // Mission suivante dans l'ordre de numérotation : pro 1, 2… puis perso 1, 2…
  const ordered = [...content.missions].sort((a, b) => (a.type === b.type ? 0 : a.type === "Pro" ? -1 : 1));
  const pos = ordered.findIndex((x) => x.slug === slug);
  const next = ordered[(pos + 1) % ordered.length];

  return (
    <PageShell
      crumbs={[{ label: "Missions", href: "/missions/" }, { label: m.title }]}
      title={m.title}
      intro={`${missionLabel(m)} · ${m.location}`}
    >
      {/* Résultat mis en avant juste sous le titre : ce que la mission a apporté */}
      {m.result && (
        <div className="glass mb-5 border-aqua/50 bg-aqua/[0.08] p-5">
          <p className="label-mono mb-2">Résultat</p>
          <p className="text-lg font-semibold text-fg">{m.result}</p>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <Card>
          <KeyValues
            rows={[
              { label: "Période", value: m.period },
              { label: "Durée", value: m.duration },
              { label: "Poste", value: m.details.post },
              { label: "Mission", value: m.details.mission },
              { label: "Moyens", value: m.details.means },
              { label: "Contraintes", value: m.details.constraints },
            ]}
          />
          {/* Les mots-clés déjà listés dans « Compétences mobilisées » ne sont pas répétés */}
          <Tags items={m.tags.filter((t) => !m.skills.some((sk) => sk.toLowerCase() === t.toLowerCase()))} />
          {m.link && (
            <a href={m.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-aqua underline underline-offset-4">
              Voir le site du projet : {m.link.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
            </a>
          )}
        </Card>
        <Card>
          <p className="label-mono mb-3">Compétences mobilisées</p>
          <ul className="grid gap-2">
            {m.skills.map((s) => (
              <li key={s} className="text-fg">
                {s}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {m.details.context && (
        <Card className="mt-5">
          <p className="label-mono mb-2">Contexte</p>
          {m.details.context.split(/\n\s*\n/).map((para, i) => (
            <p key={i} className={`text-fg${i > 0 ? " mt-3" : ""}`}>
              {para}
            </p>
          ))}
        </Card>
      )}

      <h2 className="mb-4 mt-10 text-xl font-extrabold">Les étapes</h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {m.details.steps.map((s, i) => (
          <li key={i}>
            <Card className="h-full">
              <p className="text-gradient text-3xl font-extrabold">{i + 1}</p>
              <p className="mt-2 text-fg">{s.caption}</p>
            </Card>
          </li>
        ))}
      </ol>

      {m.photos && m.photos.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 text-xl font-extrabold">En images</h2>
          <Gallery photos={m.photos.map((p) => ({ src: asset(p.image), caption: p.caption, alt: p.caption || m.title }))} />
        </>
      )}

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <Card>
          <p className="label-mono mb-2">Faits marquants</p>
          <p className="text-fg">{m.details.highlights}</p>
        </Card>
        <Card>
          <p className="label-mono mb-2">Ce que j&apos;ai appris</p>
          <p className="text-fg">{m.details.skills}</p>
        </Card>
        <Card>
          <p className="label-mono mb-2">Ce que j&apos;ai aimé</p>
          <p className="text-fg">{m.details.liked}</p>
        </Card>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={`/missions/${next.slug}/`} className="btn-neon">
          Mission suivante : {next.title} →
        </Link>
        <Link href="/missions/" className="btn-ghost">
          Toutes les missions
        </Link>
      </div>
    </PageShell>
  );
}
