import { cn } from "@/lib/brand";
import { LOGO_HORIZONTAL, LOGO_STACKED } from "./logo-paths";

type LogoProps = {
  variant?: "horizontal" | "stacked";
  /** Turquoise tag with a hairline border, as at the top of every catalogue page. */
  boxed?: boolean;
  /** Ink border on the box (guideline shows both filled and outline boxes). */
  box?: "filled" | "outline";
  className?: string;
  title?: string;
};

/**
 * Official Plei Studio wordmark (hand-lettered), vectorised from the brand guideline.
 * Colour follows `currentColor`, so it can sit on any brand background.
 */
export function Logo({ variant = "horizontal", boxed = false, box = "filled", className, title = "Plei Studio" }: LogoProps) {
  const path = variant === "stacked" ? LOGO_STACKED : LOGO_HORIZONTAL;
  const svg = (
    <svg
      viewBox={path.viewBox}
      fill="currentColor"
      role="img"
      aria-label={title}
      className={cn("block h-auto", boxed ? "w-full" : className)}
    >
      <path fillRule="evenodd" d={path.d} />
    </svg>
  );

  if (!boxed) return svg;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center border",
        box === "filled" ? "border-ink/30 bg-turquoise text-ink" : "border-ink/40 bg-transparent text-ink",
        variant === "horizontal" ? "px-[9%] py-[3.5%]" : "px-[14%] py-[12%]",
        className,
      )}
    >
      {svg}
    </span>
  );
}
