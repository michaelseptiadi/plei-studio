import { BG_CLASS, cn } from "@/lib/brand";
import type { BrandColor } from "@/lib/types";
import { Sparkle } from "./Sparkle";

/**
 * Round sticker with text running around the edge. Use one per page at most.
 * It straightens up a little on hover.
 */
export function CircleSticker({
  id,
  text,
  color = "butter",
  className,
  rotate = -8,
}: {
  /** Unique id for the text path. */
  id: string;
  text: string;
  color?: BrandColor;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={cn(
        "relative grid aspect-square rotate-[var(--r)] place-items-center rounded-full border-[1.5px] border-ink text-ink transition-[rotate] duration-500 ease-[var(--ease-bouncy)] hover:rotate-0",
        BG_CLASS[color],
        className,
      )}
      style={{ "--r": `${rotate}deg` } as React.CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
        </defs>
        <text className="font-body" fontSize="17" fontWeight="700" letterSpacing="3.2" fill="currentColor">
          <textPath href={`#${id}`} startOffset="0">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <Sparkle className="relative h-[28%] w-[28%]" fill="var(--color-paper)" />
    </div>
  );
}
