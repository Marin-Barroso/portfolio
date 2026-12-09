import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageShell } from "@/components/ui";
import { content } from "@/data/content";
import { skillAnchor } from "@/lib/site";

export const metadata: Metadata = { title: "Liste détaillée des compétences" };

// Toutes les compétences sur une seule page, rubrique par rubrique, avec les missions liées (menu du haut et « Liste détaillée » du pied de page)
export default function CompetencesPage() {
  return (
    <PageShell
      crumbs={[{ label: "Compétences" }, { label: "Liste détaillée" }]}
      title="Liste détaillée des compétences"
      intro="Toutes mes compétences, rubrique par rubrique, avec les missions et expériences où je les ai mises en pratique."
    >
      <div className="grid gap-12">
        {content.skillCategories.map((c) => {
          const skills = content.skills.technical.filter((s) => s.category === c.slug);
          return (
            <section key={c.slug}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-xl font-extrabold">{c.title}</h2>
                <Link href={`/competences/${c.slug}/`} className="text-sm font-semibold text-aqua">
                  Voir la rubrique →
                </Link>
              </div>
              <Card>
                <ul className="grid gap-4">
                  {c.slug === "langues-savoir-etre" &&
                    content.skills.languages.map((l) => (
                      <li key={l.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-3">
                        <span className="font-semibold">{l.name}</span>
                        <span className="font-mono text-label">{l.level}</span>
                      </li>
                    ))}
                  {skills.map((s) => {
                    const missions = content.missions.filter((m) => s.missions.includes(m.slug));
                    const experiences = content.timeline.experiences.filter((e) => s.experiences.includes(e.title));
                    return (
                      <li key={s.name} id={skillAnchor(s.name)} className="scroll-mt-24 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span className="font-semibold">{s.name}</span>
                          <span className="font-mono text-label">{s.level}</span>
                        </div>
                        {(missions.length > 0 || experiences.length > 0) && (
                          <ul className="mt-2 grid gap-1 text-sm">
                            {missions.map((m) => (
                              <li key={m.slug}>
                                <Link href={`/missions/${m.slug}/`} className="text-aqua underline underline-offset-4">
                                  Mission : {m.title}
                                </Link>
                              </li>
                            ))}
                            {experiences.map((e) => (
                              <li key={e.title} className="text-soft">
                                Expérience : {e.title}, {e.company}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
