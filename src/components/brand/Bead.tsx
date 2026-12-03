import { cn } from "@/lib/brand";

/** A small round bead: used as a separator, bullet or center dot. */
export function Bead({ className, fill = "var(--color-turquoise)" }: { className?: string; fill?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 rounded-full border-[1.5px] border-ink", className)}
      style={{ backgroundColor: fill }}
    />
  );
}
