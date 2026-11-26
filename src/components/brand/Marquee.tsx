import { cn } from "@/lib/brand";
import { Doodle, type DoodleName } from "./Doodles";

const SEPARATORS: DoodleName[] = ["sparkle", "heart", "star", "flower"];

/**
 * Hand-lettered word band. It drifts only while you scroll past it
 * (CSS scroll-driven animation) — no constant motion, and static where unsupported.
 */
export function Marquee({
  words,
  className,
  reverse,
  tilt = -1.2,
}: {
  words: string[];
  className?: string;
  reverse?: boolean;
  tilt?: number;
}) {
  const loop = [...words, ...words, ...words];
  return (
    <div className={cn("relative overflow-hidden border-y-[1.5px] border-ink py-3", className)} style={{ transform: `rotate(${tilt}deg)` }}>
      <p className="sr-only">{words.join(", ")}</p>
      <div className="marquee-track" data-direction={reverse ? "reverse" : undefined} aria-hidden="true">
        {loop.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 font-display text-[2.6rem] leading-none sm:text-5xl">
            {w}
            <Doodle name={SEPARATORS[i % SEPARATORS.length]} className="h-6 w-6" fill="var(--color-paper)" strokeWidth={5} />
          </span>
        ))}
      </div>
    </div>
  );
}
