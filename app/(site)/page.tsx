import Link from "next/link";
import MissionCard from "@/components/MissionCard";
import Reveal from "@/components/Reveal";
import { Card } from "@/components/ui";
import { content } from "@/data/content";
import { PDF_NAME, PDF_URL, asset } from "@/lib/site";

export default function Home() {
  const { hero, missions, about } = content;
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-16 sm:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <Reveal>
            <h1 className="text-gradient mb-6 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Marin Barroso, technicien R&amp;D mécanique.
            </h1>
            <p className="mb-6 max-w-2xl text-lg text-soft">{hero.tagline}</p>
            {/* Badge cliquable : mène à la page Alternance (Proditec) */}
            <Link
              href="/parcours/alternance/"
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-aqua/40 bg-aqua/10 px-4 py-2 text-sm font-semibold text-aqua transition-colors hover:border-aqua hover:bg-aqua/20"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-aqua" aria-hidden="true" />
              {hero.badge}
              <span aria-hidden="true">→</span>
            </Link>
            <div className="flex flex-wrap gap-3">
              <Link href="/missions/" className="btn-neon">
                {hero.buttons.missions}
              </Link>
              <a href={PDF_URL} download={PDF_NAME} className="btn-ghost">
                <span aria-hidden="true">⬇</span> Télécharger en PDF
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative mx-auto w-56 sm:w-64 md:w-72">
            {/* Halo rond derrière la photo, et bas de la photo en fondu : elle se fond dans le fond au lieu d'être coupée net */}
            <div className="absolute inset-x-0 top-6 aspect-square rounded-full bg-gradient-to-br from-violet/45 to-teal/35 blur-3xl" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
            <img
              src={asset(about.image)}
              alt="Marin Barroso"
              className="relative w-full [mask-image:radial-gradient(ellipse_50%_62%_at_50%_36%,black_62%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_50%_62%_at_50%_36%,black_62%,transparent_100%)]"
            />
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {hero.quickStats.map((s) => (
            <Card key={s.label} className="text-center">
              <p className="text-gradient text-3xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm text-soft">{s.label}</p>
            </Card>
          ))}
        </Reveal>
      </section>

      <section id="a-propos" className="scroll-mt-24 pb-16">
        <Reveal>
          <h2 className="mb-6 text-2xl font-extrabold">À propos de moi</h2>
          <Card className="grid gap-6 md:grid-cols-[2fr_1fr]">
            <p className="text-lg leading-relaxed text-fg">{about.text}</p>
            <div>
              <p className="label-mono mb-3">Centres d&apos;intérêt</p>
              <ul className="grid gap-1.5 text-fg">
                {about.interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </Card>
        </Reveal>
      </section>

      {/* Missions récentes : les pro d'abord, les perso en dessous */}
      {[
        { id: "pro", title: "Missions pro récentes", list: missions.filter((m) => m.type === "Pro").slice(0, 3) },
        { id: "perso", title: "Missions perso récentes", list: missions.filter((m) => m.type === "Perso").slice(0, 3) },
      ].map((g) =>
        g.list.length === 0 ? null : (
          <section key={g.id} className="pb-12">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl font-extrabold">{g.title}</h2>
                <Link href={`/missions/#${g.id}`} className="text-sm font-semibold text-aqua hover:underline">
                  Toutes les missions {g.id} →
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {g.list.map((m, i) => (
                <Reveal key={m.slug} delay={i * 0.08}>
                  <MissionCard mission={m} />
                </Reveal>
              ))}
            </div>
          </section>
        )
      )}
    </div>
  );
}
