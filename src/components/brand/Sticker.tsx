import { BG_CLASS, cn } from "@/lib/brand";
import type { BrandColor } from "@/lib/types";

/**
 * Round sticker with hand-lettered text running around the edge.
 * Static by default; gives a little wiggle on hover (no constant motion).
 */
export function CircleSticker({
  id,
  text,
  center,
  color = "butter",
  className,
  rotate = -8,
}: {
  /** Unique id for the text path. */
  id: string;
  text: string;
  center?: React.ReactNode;
  color?: BrandColor;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={cn(
        "wiggle-hover relative grid aspect-square place-items-center rounded-full border-[1.5px] border-ink text-ink shadow-[3px_3px_0_0_#000]",
        BG_CLASS[color],
        className,
      )}
      style={{ "--r": `${rotate}deg`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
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
      <div className="relative">{center}</div>
    </div>
  );
}

/** Rectangular paper label, like a little name tag stuck on the page. */
export function TagSticker({
  children,
  color = "paper",
  rotate = -4,
  className,
}: {
  children: React.ReactNode;
  color?: BrandColor;
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "wiggle-hover inline-block rounded-[4px] border-[1.5px] border-ink px-3 py-1 font-display text-[1.6rem] leading-none text-ink shadow-[2px_2px_0_0_#000]",
        BG_CLASS[color],
        className,
      )}
      style={{ "--r": `${rotate}deg`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

/** Strip of translucent washi tape. Position it with utility classes. */
export function Tape({
  className,
  color = "butter",
  rotate = -6,
}: {
  className?: string;
  color?: BrandColor;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("tape", className)}
      style={{ "--tape-color": `var(--color-${color})`, transform: `rotate(${rotate}deg)` } as React.CSSProperties}
    />
  );
}
