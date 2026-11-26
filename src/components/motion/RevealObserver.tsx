"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One lightweight IntersectionObserver for the whole site.
 * Any element with `data-reveal` fades/slides in once when scrolled into view.
 * Elements already on screen are revealed immediately (no flash), and nothing
 * is ever hidden without JavaScript or when reduced motion is preferred.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }

    const vh = window.innerHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) el.setAttribute("data-revealed", "");
    }
    root.setAttribute("data-reveal-ready", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    els.forEach((el) => !el.hasAttribute("data-revealed") && io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
