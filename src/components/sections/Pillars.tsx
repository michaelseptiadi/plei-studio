import { Doodle } from "@/components/brand/Doodles";
import { BG_CLASS, cn } from "@/lib/brand";
import type { Pillar } from "@/data/content";

const TILT = [-2, 1.5, -1, 2];

/** Brand philosophy as a row of index cards (each tilts back straight on hover). */
export function PillarCards({ pillars, headingLevel = "h3" }: { pillars: Pillar[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
      {pillars.map((p, i) => (
        <li
          key={p.title}
          data-reveal="pop" suppressHydrationWarning
          style={{ "--d": `${i * 100}ms`, "--r": `${TILT[i % TILT.length]}deg` } as React.CSSProperties}
        >
          <div
            className={cn(
              "card-print flex h-full flex-col p-7 pt-8 shadow-[var(--shadow-print)] transition-[rotate,translate,box-shadow] duration-500 ease-[var(--ease-bouncy)] rotate-[var(--r)] hover:-translate-y-1 hover:rotate-0 hover:shadow-[var(--shadow-print-lg)]",
              BG_CLASS[p.color],
            )}
          >
            <Doodle name={p.doodle} className="h-12 w-12" fill="var(--color-paper)" strokeWidth={4} />
            <p className="eyebrow mt-7 text-[0.7rem]">{p.kicker}</p>
            <H className="mt-2 font-heading text-[2rem] leading-[1.05]">{p.title}</H>
            <p className="mt-4 text-[0.97rem] leading-relaxed">{p.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
