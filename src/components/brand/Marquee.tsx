import { cn } from "@/lib/brand";
import { Sparkle } from "./Sparkle";

/**
 * Hand-lettered word band that runs continuously from right to left.
 * The track holds two identical copies of the words and slides by exactly
 * half its width before starting over, so the loop has no visible seam.
 * Hovering pauses it, and it stays still for people who prefer reduced motion.
 */
export function Marquee({ words, className }: { words: string[]; className?: string }) {
  // Each copy repeats the list so it is always wider than the screen.
  const copy = [...words, ...words];
  return (
    <div className={cn("marquee overflow-hidden border-y-[1.5px] border-ink pb-4 pt-2", className)}>
      <p className="sr-only">{words.join(", ")}</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((c) => (
          <div key={c} className="flex shrink-0">
            {copy.map((w, i) => (
              <span key={i} className="flex shrink-0 items-center gap-10 pr-10 font-display text-[1.9rem] leading-none sm:text-[2.4rem]">
                {w}
                <Sparkle className="h-5 w-5" fill="var(--color-paper)" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
