import { cn } from "@/lib/brand";

/**
 * Shows a real value when provided, otherwise a clearly-marked placeholder
 * (dashed underline + tooltip) so missing content is easy to spot and replace.
 */
export function Fillable({
  value,
  placeholder,
  className,
  hint = "Placeholder: replace in src/data",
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
    <div className={cn("rounded-2xl border border-dashed border-ink/40 px-5 py-4 text-[0.98rem]", className)}>
      <p className="mb-3">
        <span className="pill">{label}</span>
      </p>
      {children}
    </div>
  );
}
