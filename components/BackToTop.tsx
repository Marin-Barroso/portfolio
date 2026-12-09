"use client";

import { useEffect, useState } from "react";

// Bouton « Haut de page » : apparaît après un écran de défilement, utile sur les longues fiches mission
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById("contenu")?.focus({ preventScroll: true });
      }}
      aria-label="Revenir en haut de la page"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-panel/90 text-xl text-fg shadow-xl shadow-black/50 backdrop-blur transition-opacity hover:border-aqua hover:text-aqua ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
