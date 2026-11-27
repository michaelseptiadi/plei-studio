import { cn } from "@/lib/brand";

/** The one recurring brand motif: a small four-point sparkle with an ink outline. */
export function Sparkle({ className, fill = "var(--color-turquoise)" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" focusable="false">
      <path
        d="M50 4c3 32 14 43 46 46-32 3-43 14-46 46-3-32-14-43-46-46 32-3 43-14 46-46Z"
        fill={fill}
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
