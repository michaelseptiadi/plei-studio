import { cn } from "@/lib/brand";

/** Small ↗ arrow for text links. Nudges up and right when its `group` parent is hovered. */
export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn(
        "h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-[var(--ease-bouncy)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

/** Small underlined text link with an arrow (like "See all 7 ↗"). Add `group` so the arrow moves on hover. */
export const textLink =
  "group inline-flex items-center gap-1.5 text-[0.85rem] font-bold leading-none underline decoration-ink/40 decoration-1 underline-offset-[5px] transition-colors duration-200 hover:decoration-ink";
