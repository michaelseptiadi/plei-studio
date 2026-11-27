import { cn } from "@/lib/brand";
import { Sparkle } from "./Sparkle";

/**
 * Hand-lettered word band. It drifts only while you scroll past it
 * (CSS scroll-driven animation): no constant motion, and static where unsupported.
 */
export function Marquee({ words, className }: { words: string[]; className?: string }) {
  const loop = [...words, ...words, ...words];
  return (
    <div className={cn("overflow-hidden border-y-[1.5px] border-ink py-3", className)}>
      <p className="sr-only">{words.join(", ")}</p>
      <div className="marquee-track" aria-hidden="true">
        {loop.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 font-display text-[2.4rem] leading-none sm:text-5xl">
            {w}
            <Sparkle className="h-5 w-5" fill="var(--color-paper)" />
          </span>
        ))}
      </div>
    </div>
  );
}
