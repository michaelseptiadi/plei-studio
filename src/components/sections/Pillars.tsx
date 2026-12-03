import { BG_CLASS, cn } from "@/lib/brand";
import type { Pillar } from "@/data/content";

/** Brand philosophy as a row of color cards that lift on hover. */
export function PillarCards({ pillars, headingLevel = "h3" }: { pillars: Pillar[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {pillars.map((p, i) => (
        <li
          key={p.title}
          className={cn("frame flex flex-col p-7 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] hover:-translate-y-1 hover:shadow-[var(--shadow-pop)]", BG_CLASS[p.color])}
          data-reveal
          suppressHydrationWarning
          style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
        >
          <p className="font-display text-[2.6rem] leading-[0.8]" aria-hidden="true">
            0{i + 1}
          </p>
          <H className="mt-8 font-heading text-[1.6rem] leading-[1.15]">{p.title}</H>
          <p className="mt-3 text-[0.97rem] leading-relaxed">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
