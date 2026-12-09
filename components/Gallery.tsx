"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; caption?: string };

// Galerie « En images » : un clic ouvre l'image en grand dans une fenêtre sur la page
// (flèches ← → pour passer d'une image à l'autre, Échap ou clic à côté pour fermer).
// Sans JavaScript, le lien ouvre simplement l'image.
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const move = useCallback((step: number) => setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    const onClose = () => setIndex(null);
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [move]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <figure key={p.src} className="glass overflow-hidden !p-0">
            <a
              href={p.src}
              onClick={(e) => {
                e.preventDefault();
                open(i);
              }}
              className="group relative block"
              aria-label={`Agrandir l'image : ${p.alt}`}
            >
              {/* Image entière (object-contain) : les captures d'écran ne sont pas rognées */}
              {/* eslint-disable-next-line @next/next/no-img-element -- export statique, images déjà optimisées à l'envoi */}
              <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full bg-black/40 object-contain" />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 rounded-full border border-white/25 bg-ink/80 px-2.5 py-1 text-xs font-semibold text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                ⤢ Agrandir
              </span>
            </a>
            {p.caption && <figcaption className="px-4 py-3 text-sm text-soft">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={current ? current.alt : "Image agrandie"}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
            <img src={current.src} alt={current.alt} className="max-h-[80dvh] max-w-full rounded-xl object-contain shadow-2xl" />
            <div className="flex w-full max-w-3xl items-center gap-3 text-fg">
              {photos.length > 1 && (
                <button type="button" onClick={() => move(-1)} className="btn-ghost !px-4 !py-2 text-sm" aria-label="Image précédente">
                  ←
                </button>
              )}
              <p className="flex-1 text-center text-sm">
                {current.caption}
                {photos.length > 1 && <span className="ml-2 text-soft">({(index ?? 0) + 1}/{photos.length})</span>}
              </p>
              {photos.length > 1 && (
                <button type="button" onClick={() => move(1)} className="btn-ghost !px-4 !py-2 text-sm" aria-label="Image suivante">
                  →
                </button>
              )}
              <button type="button" onClick={close} className="btn-neon !px-4 !py-2 text-sm" autoFocus>
                Fermer
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
