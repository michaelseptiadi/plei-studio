import { cn } from "@/lib/brand";

/**
 * Shows a real value when provided, otherwise a clearly-marked placeholder
 * (dashed underline + tooltip) so missing content is easy to spot and replace.
 */
export function Fillable({
  value,
  placeholder,
  className,
  hint = "Placeholder — replace in src/data",
}: {
  value: React.ReactNode | null | undefined;
  placeholder: string;
  className?: string;
  hint?: string;
}) {
  if (value !== null && value !== undefined && value !== "") return <>{value}</>;
  return (
    <span className={cn("fillable", className)} title={hint}>
      {placeholder}
    </span>
  );
}

/** Block-level placeholder for missing copy (stories, descriptions). */
export function PlaceholderCopy({ children, label = "placeholder", className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-lg border-[1.5px] border-dashed border-turquoise bg-turquoise/10 px-5 pb-4 pt-6 text-[0.98rem]",
        className,
      )}
    >
      <span className="stamp absolute -top-3 left-4 border-turquoise bg-paper text-ink">{label}</span>
      {children}
    </div>
  );
}
