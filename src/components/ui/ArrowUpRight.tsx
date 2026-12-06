import { cn } from "@/lib/brand";

/** Small ↗ arrow for pill links. Nudges up and right when its `group` parent is hovered. */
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

/** Small rounded pill link style (like "See all ↗"). Add `group` so the arrow moves on hover. */
export const pillLink =
  "group inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-paper px-4 py-2 text-[0.8rem] font-bold leading-none transition-colors duration-200 hover:bg-butter";
