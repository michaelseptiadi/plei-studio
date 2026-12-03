"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/brand";

/**
 * Previous / next buttons for a `.scroll-row` elsewhere on the page (found by id).
 * Each click moves one card; a button dims when the row can't go further that way.
 */
export function ScrollButtons({ targetId, className }: { targetId: string; className?: string }) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const row = document.getElementById(targetId);
    if (!row) return;
    const update = () =>
      setEdge({
        start: row.scrollLeft <= 4,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
      });
    const frame = requestAnimationFrame(update);
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  const go = (dir: 1 | -1) => {
    const row = document.getElementById(targetId);
    const card = row?.firstElementChild;
    if (!row || !card) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-[translate,box-shadow,opacity] duration-300 ease-[var(--ease-bouncy)] enabled:hover:-translate-y-0.5 enabled:hover:shadow-[2px_2px_0_0_var(--color-ink)] disabled:opacity-30";

  return (
    <div className={cn("flex gap-2", className)}>
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          className={btn}
          aria-controls={targetId}
          aria-label={dir < 0 ? "Scroll to previous pieces" : "Scroll to more pieces"}
          disabled={dir < 0 ? edge.start : edge.end}
          onClick={() => go(dir)}
        >
          <svg viewBox="0 0 24 14" className={cn("h-3 w-5", dir < 0 && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 7h21M16 1.5 22 7l-6 5.5" />
          </svg>
        </button>
      ))}
    </div>
  );
}
