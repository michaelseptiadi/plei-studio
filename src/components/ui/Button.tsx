import Link from "next/link";
import { cn } from "@/lib/brand";

type Variant = "primary" | "secondary" | "turquoise" | "text";

/** Flat rectangles, like the logo tag on the catalogue pages: no rounded corners, lifts or shadows. */
const base =
  "group/btn inline-flex items-center justify-center gap-2.5 font-body text-[0.92rem] font-bold tracking-wide transition-colors duration-200";

const box = "border border-ink px-6 py-3.5";

const variants: Record<Variant, string> = {
  primary: `${box} bg-ink text-paper hover:bg-turquoise hover:text-ink`,
  turquoise: `${box} bg-turquoise text-ink hover:bg-ink hover:text-paper`,
  secondary: `${box} bg-transparent text-ink hover:bg-ink hover:text-paper`,
  text: "py-1 text-ink underline decoration-1 underline-offset-[6px] hover:decoration-[2px]",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 14"
      className="h-3 w-5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 7h21M16 1.5 22 7l-6 5.5" />
    </svg>
  );
}

type ButtonLinkProps = {
  href: string | null;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  /** Opens in a new tab (for social links). */
  external?: boolean;
  /** Shown when href is missing (placeholder link). */
  placeholderNote?: string;
};

/** Call-to-action link. If `href` is null it renders a clearly-marked inactive placeholder. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, className, external, placeholderNote }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], className);

  if (!href) {
    return (
      <span className="inline-flex flex-col items-start gap-2">
        <span className={cn(cls, "pointer-events-none cursor-not-allowed opacity-50")} aria-disabled="true">
          {children}
        </span>
        <span className="pill">{placeholderNote ?? "link to be added"}</span>
      </span>
    );
  }

  if (/^(mailto|tel):/.test(href)) {
    return (
      <a href={href} className={cls}>
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        {arrow && <Arrow />}
        <span className="sr-only">{" (opens in a new tab)"}</span>
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
