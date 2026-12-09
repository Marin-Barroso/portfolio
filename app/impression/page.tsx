import type { Metadata } from "next";
import { content } from "@/data/content";
import { SITE_URL, missionLabel } from "@/lib/site";
import "./print.css";
import TocPages from "./TocPages";

// Source du PDF téléchargeable : une page HTML par page A4, imprimée par scripts/generate-pdf.mjs
export const metadata: Metadata = {
  title: "Portfolio PDF",
  robots: { index: false },
};


const { hero, contact, about, skills, timeline, missions, competenceTable, skillCategories, formation } = content;
// Une fiche mission peut tenir sur plusieurs pages : la numérotation est faite par Chrome
// (marges @page de print.css), le sommaire renvoie donc vers des liens internes
const SUMMARY = [
  { label: "Profil et alternance", id: "profil" },
  { label: "Curriculum vitae", id: "cv" },
  { label: "Compétences", id: "competences" },
  ...[...missions].sort((a, b) => (a.type === b.type ? 0 : a.type === "Pro" ? -1 : 1)).map((m) => ({ label: `${missionLabel(m)} · ${m.title}`, id: m.slug })),
  { label: "Ma formation", id: "formation" },
];


function Page({ id, section, large, dense, children }: { id: string; section: string; large?: boolean; dense?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`page${large ? " large" : ""}${dense ? " dense" : ""}`}>
      <header className="page-head">
        <span>
          <b>Marin Barroso</b> · Portfolio
        </span>
        <span>{section}</span>
      </header>
      {children}
    </section>
  );
}

// Au-delà de cette longueur cumulée, les trois encadrés d'une fiche passent en pleine largeur
const LONG_TEXT = 450;
function longTexts(m: (typeof missions)[number]) {
  const { highlights, skills: learned, liked } = m.details;
  return highlights.length + learned.length + liked.length > LONG_TEXT;
}

// Compétences et mots-clés sans doublon (même mot avec une autre casse compris)
function uniqueTags(list: string[]) {
  const seen = new Set<string>();
  return list.filter((t) => {
    const key = t.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Missions (« pro 1 », « perso 2 »…) où une compétence a été pratiquée
function missionNumbers(slugs: string[]) {
  return missions.filter((m) => slugs.includes(m.slug)).map((m) => missionLabel(m).replace("Mission ", ""));
}

export default function PrintPortfolio() {
  return (
    <div className="pdf">
      {/* 1. Couverture */}
      <section className="page cover">
        <div>
          <p className="kicker">Portfolio · 2026</p>
          <h1 className="cover-name" style={{ marginTop: "10mm" }}>
            Marin
            <br />
            Barroso
          </h1>
          <p style={{ marginTop: "8mm", fontSize: "16pt", fontWeight: 600 }}>{hero.subtitle}</p>
          <p style={{ marginTop: "3mm", color: "#c4c4e8", maxWidth: "140mm" }}>{hero.tagline}</p>
          <p className="badge" style={{ marginTop: "8mm" }}>
            En alternance 2026-2027 chez Proditec · contrat d&apos;apprentissage
          </p>
        </div>
        <div className="grid3" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {hero.quickStats.map((s) => (
            <div key={s.label} className="stat">
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="contact">
          <p>
            <span>Téléphone</span>
            <a href={`tel:${contact.phoneInternational}`}>{contact.phone}</a>
          </p>
          <p>
            <span>Email</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>
            <span>Localisation</span>
            {contact.city} · {contact.license}
          </p>
          <p>
            <span>Site</span>
            <a href={SITE_URL}>marin-barroso.github.io/portfolio</a>
          </p>
        </div>
      </section>

      {/* 2. Profil */}
      <Page id="profil" section="Profil">
        <div>
          <p className="kicker">Qui suis-je ?</p>
          <h2 className="title">Passionné de mécanique, à l&apos;aise en atelier comme au bureau</h2>
        </div>
        <p style={{ fontSize: "11pt" }}>{about.text}</p>
        <div className="box tint">
          <p className="h3">Mon alternance 2026-2027</p>
          <dl className="kv">
            {/* Version courte dans le PDF : la page Profil doit tenir sur une page avec le sommaire */}
            {[
              { label: "Entreprise", value: "Proditec, Pessac · technicien R&D mécanique" },
              { label: "Contrat", value: "Contrat d'apprentissage, du 4 novembre 2026 au 29 octobre 2027" },
            ].map((d) => (
              <div key={d.label} style={{ display: "contents" }}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid2">
          <div className="box">
            <p className="h3">Langues</p>
            <ul className="list">
              {skills.languages.map((l) => (
                <li key={l.name} style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>{l.name}</b>
                  <span>{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="box">
            <p className="h3">Centres d&apos;intérêt</p>
            <ul className="list" style={{ gap: "1.5mm" }}>
              {about.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="box">
          <p className="h3">Sommaire</p>
          <ul className="list" style={{ gap: "1.2mm" }}>
            {SUMMARY.map((s) => (
              <li key={s.label}>
                <a href={`#${s.id}`} className="toc-line">
                  <span>
                    <span style={{ color: "var(--violet)", fontWeight: 800 }}>→</span> {s.label}
                  </span>
                  <span className="toc-page" data-page-for={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Page>

      {/* 3. CV */}
      <Page id="cv" section="Curriculum vitae">
        <div>
          <p className="kicker">Curriculum vitae</p>
          <h2 className="title">Formation et expériences</h2>
        </div>
        <div className="box">
          <p className="h3">Formation</p>
          <ul className="list">
            {timeline.education.map((e) => (
              <li key={e.title} className="tl-item">
                <span className="when">{e.year}</span>
                <span>
                  <b>{e.title}</b> · {e.specialty}
                  <br />
                  <span className="muted">{e.location}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="box">
          <p className="h3">Expériences professionnelles</p>
          <ul className="list">
            {timeline.experiences.map((e) => (
              <li key={e.title + e.year} className="tl-item">
                <span className="when">
                  {e.year}
                  <br />
                  <span className="muted" style={{ fontWeight: 400, fontSize: "8.5pt" }}>
                    {e.duration}
                  </span>
                </span>
                <span>
                  <b>{e.title}</b> · <span className="muted">{e.company}</span>
                  {e.description && (
                    <>
                      <br />
                      {e.description}
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Page>

      {/* 4. Compétences */}
      <Page id="competences" section="Compétences" dense>
        <div>
          <p className="kicker">Compétences</p>
          <h2 className="title">Ce que je sais faire, et où je l&apos;ai appris</h2>
        </div>
        {/* Deux colonnes équilibrées (et non une grille) : le tableau remonte sur la même page */}
        <div className="cols2">
          {skillCategories.map((c) => (
            <div key={c.slug} className="box">
              <p className="h3">{c.title}</p>
              <ul className="list" style={{ gap: "1mm" }}>
                {skills.technical
                  .filter((s) => s.category === c.slug)
                  .map((s) => {
                    const nums = missionNumbers(s.missions);
                    return (
                      <li key={s.name}>
                        <b>{s.name}</b>
                        <br />
                        <span className="muted" style={{ fontSize: "8.5pt" }}>
                          {s.level}
                          {nums.length > 0 && ` · mission${nums.length > 1 ? "s" : ""} ${nums.join(", ")}`}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
        <div className="box">
          <p className="h3">Tableau de valorisation des compétences</p>
          <table className="table">
            <thead>
              <tr>
                <th>Activité</th>
                <th>Savoir</th>
                <th>Savoir-faire</th>
                <th>Savoir-être</th>
              </tr>
            </thead>
            <tbody>
              {competenceTable.map((r) => (
                <tr key={r.activity}>
                  <th>{r.activity}</th>
                  <td>{r.savoir}</td>
                  <td>{r.savoirFaire}</td>
                  <td>{r.savoirEtre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Page>

      {/* 5 à 8. Fiches mission */}
      {[...missions].sort((a, b) => (a.type === b.type ? 0 : a.type === "Pro" ? -1 : 1)).map((m) => (
        // Fiche courte (5 étapes au plus, textes courts) : texte plus grand ; sinon texte normal pour tenir sur moins de pages
        <Page key={m.slug} id={m.slug} large={m.details.steps.length <= 5 && !longTexts(m)} dense={longTexts(m) && m.details.steps.length <= 5} section={missionLabel(m)}>
          <div>
            <p className="kicker">
              {missionLabel(m)} · {m.type === "Pro" ? "Mission en entreprise" : "Projet personnel"}
            </p>
            <h2 className="title">{m.title}</h2>
            <p className="muted" style={{ marginTop: "2mm" }}>
              {m.location} · {m.period} · {m.duration}
              {m.link && (
                <>
                  {" · "}
                  <a href={m.link}>{m.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>
                </>
              )}
            </p>
          </div>
          <div className="box tint">
            <dl className="kv">
              <dt>Poste</dt>
              <dd>{m.details.post}</dd>
              <dt>Mission</dt>
              <dd>{m.details.mission}</dd>
              <dt>Moyens</dt>
              <dd>{m.details.means}</dd>
              <dt>Contraintes</dt>
              <dd>{m.details.constraints}</dd>

              {m.result && (
                <>
                  <dt>Résultat</dt>
                  <dd>
                    <b>{m.result}</b>
                  </dd>
                </>
              )}
            </dl>
          </div>
          <div>
            <p className="h3">Les étapes</p>
            {m.details.steps.length > 3 ? (
              <ol className="grid2 steps-compact" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {m.details.steps.map((s, j) => (
                  <li key={j} className="box">
                    <span className="step-num">{j + 1}</span>
                    <span>{s.caption}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ol className="grid3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {m.details.steps.map((s, j) => (
                  <li key={j} className="box">
                    <p className="step-num">{j + 1}</p>
                    <p style={{ marginTop: "2mm" }}>{s.caption}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
          {/* Textes longs : « Faits marquants » en pleine largeur, les deux autres côte à côte (plutôt que trois colonnes étroites) */}
          {(() => {
            const box = (title: string, text: string) => (
              <div className="box">
                <p className="kicker" style={{ marginBottom: "2mm" }}>
                  {title}
                </p>
                <p>{text}</p>
              </div>
            );
            return longTexts(m) ? (
              <>
                {box("Faits marquants", m.details.highlights)}
                <div className="grid2">
                  {box("Ce que j'ai appris", m.details.skills)}
                  {box("Ce que j'ai aimé", m.details.liked)}
                </div>
              </>
            ) : (
              <div className="grid3">
                {box("Faits marquants", m.details.highlights)}
                {box("Ce que j'ai appris", m.details.skills)}
                {box("Ce que j'ai aimé", m.details.liked)}
              </div>
            );
          })()}
          {m.photos && m.photos.length > 0 && (
            <div className="grid2">
              {m.photos.slice(0, 2).map((p) => (
                <figure key={p.image} style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- page imprimée en PDF */}
                  <img src={p.image} alt={p.caption || m.title} style={{ width: "100%", height: "42mm", objectFit: "contain", background: "var(--tint)", borderRadius: "3mm" }} />
                  {p.caption && (
                    <figcaption className="muted" style={{ fontSize: "8.5pt", marginTop: "1.5mm" }}>
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
          <div>
            <p className="h3">Compétences mobilisées</p>
            <div className="tags">
              {uniqueTags([...m.skills, ...m.tags]).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </Page>
      ))}

      {/* Dernière page : formation et contact */}
      <Page id="formation" section="Ma formation">
        <div>
          <p className="kicker">Ma formation</p>
          <h2 className="title">Bachelor en Sciences et Ingénierie, mécanique-production</h2>
          <p className="muted" style={{ marginTop: "2mm" }}>
            Arts et Métiers Bordeaux-Talence · bac+3 accrédité par la CTI, grade de licence
          </p>
        </div>
        <p>
          Le Bachelor de Technologie des Arts et Métiers forme en trois ans des techniciens supérieurs polyvalents pour l&apos;industrie. Sa
          pédagogie repose sur le projet technologique, de la conception à la fabrication puis au contrôle, et se termine par une année en
          alternance.
        </p>
        <div className="grid3">
          {formation.years.map((y) => (
            <div key={y.year} className="box">
              <p className="kicker">{y.year}</p>
              <p className="h3" style={{ marginTop: "1mm" }}>
                {y.title}
              </p>
              <p style={{ fontSize: "9.5pt" }}>{y.text}</p>
            </div>
          ))}
        </div>
        <div className="grid2" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "3mm" }}>
          {formation.pillars.map((p) => (
            <div key={p.title} className="box tint">
              <p className="h3" style={{ color: "var(--violet)" }}>
                {p.title}
              </p>
              <p style={{ fontSize: "9pt" }}>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="box tint" style={{ marginTop: "auto" }}>
          <p className="h3">Me contacter</p>
          <dl className="kv">
            <dt>Téléphone</dt>
            <dd>
              <a href={`tel:${contact.phoneInternational}`}>{contact.phone}</a>
            </dd>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
            <dt>Site</dt>
            <dd>
              <a href={SITE_URL}>{SITE_URL}</a>
            </dd>
            <dt>LinkedIn</dt>
            <dd>
              <a href={contact.linkedin}>linkedin.com/in/marin-barroso-35ab832a5</a>
            </dd>
          </dl>
        </div>
      </Page>
      <TocPages />
    </div>
  );
}
