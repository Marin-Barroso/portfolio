"use client";

import { useEffect } from "react";

// Numéros de page du sommaire du PDF. Chrome ne les donne pas avant l'impression : ils sont calculés ici,
// après le chargement, en simulant le découpage en pages A4 (zone utile 178 × 259 mm, comme les marges @page
// de print.css ; un bloc « break-inside: avoid » qui ne tient pas en bas de page passe en entier à la suivante).
export default function TocPages() {
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const root = document.documentElement;
      root.classList.add("measure");
      const mm = 96 / 25.4;
      const H = 259 * mm;
      const atoms = (el: Element, out: Element[]) => {
        for (const c of el.children) {
          const style = getComputedStyle(c);
          if (style.breakInside === "avoid" || c.children.length === 0 || style.display === "inline") out.push(c);
          else atoms(c, out);
        }
        return out;
      };
      let page = 1;
      for (const sec of document.querySelectorAll<HTMLElement>(".pdf > section")) {
        const target = document.querySelector(`[data-page-for="${sec.id}"]`);
        if (target) target.textContent = String(page);
        if (sec.classList.contains("cover")) {
          page += 1;
          continue;
        }
        const top0 = sec.getBoundingClientRect().top;
        const blocks = atoms(sec, [])
          .map((a) => {
            const r = a.getBoundingClientRect();
            return [r.top - top0, r.bottom - top0];
          })
          .filter(([t, b]) => b > t)
          .sort((x, y) => x[0] - y[0]);
        let end = H;
        let offset = 0;
        let pages = 1;
        for (const [t0, b0] of blocks) {
          const t = t0 + offset;
          const b = b0 + offset;
          if (t >= end) {
            const skip = Math.floor((t - end) / H) + 1;
            end += skip * H;
            pages += skip;
          }
          if (b > end && b - t <= H) {
            // Bloc insécable : il passe en entier à la page suivante
            offset += end - t;
            end += H;
            pages++;
          } else {
            while (b > end) {
              end += H;
              pages++;
            }
          }
        }
        page += pages;
      }
      root.classList.remove("measure");
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
