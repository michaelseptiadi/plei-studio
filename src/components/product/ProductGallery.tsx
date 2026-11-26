"use client";

import { useState } from "react";
import { cn } from "@/lib/brand";

/**
 * Product image gallery. Slides & thumbnails are rendered on the server and
 * passed in, so this client component only handles which one is showing.
 */
export function ProductGallery({
  slides,
  thumbs,
  labels,
  productName,
}: {
  slides: React.ReactNode[];
  thumbs: React.ReactNode[];
  labels: string[];
  productName: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-5 lg:flex-row-reverse lg:items-start">
      <div className="relative flex-1">
        <div className="card-print relative aspect-[4/5] overflow-hidden shadow-[var(--shadow-print-lg)]" aria-live="polite">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={cn(
                "absolute inset-0 transition-[opacity,scale] duration-500 ease-[var(--ease-soft)]",
                i === active ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0",
              )}
              aria-hidden={i !== active}
              inert={i !== active}
            >
              {slide}
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing image {active + 1} of {slides.length}: {labels[active]}
        </p>
      </div>

      <ul className="flex gap-3 lg:w-[5.5rem] lg:flex-col" aria-label={`${productName} images`}>
        {thumbs.map((thumb, i) => (
          <li key={i} className="w-[22%] max-w-[5.5rem] lg:w-full">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Show image ${i + 1}: ${labels[i]}`}
              className={cn(
                "relative block aspect-square w-full overflow-hidden rounded-lg border-[1.5px] border-ink transition-[translate,box-shadow] duration-300",
                i === active ? "-translate-y-0.5 shadow-[3px_3px_0_0_#000] ring-2 ring-turquoise ring-offset-2 ring-offset-paper" : "opacity-80 hover:opacity-100",
              )}
            >
              {thumb}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
