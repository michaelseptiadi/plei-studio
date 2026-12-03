import Link from "next/link";
import { cn } from "@/lib/brand";

type Variant = "primary" | "secondary" | "turquoise" | "text";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 font-body text-[0.95rem] font-bold tracking-wide transition-[translate,box-shadow,background-color,color] duration-300 ease-[var(--ease-bouncy)]";

const lift = "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-0 active:shadow-none";

const variants: Record<Variant, string> = {
  primary: `rounded-full border-[1.5px] border-ink bg-ink px-6 py-3.5 text-paper hover:shadow-[4px_4px_0_0_var(--color-turquoise)] ${lift}`,
  turquoise: `rounded-full border-[1.5px] border-ink bg-turquoise px-6 py-3.5 text-ink hover:shadow-[var(--shadow-pop)] ${lift}`,
  secondary: `rounded-full border-[1.5px] border-ink bg-paper px-6 py-3.5 text-ink hover:bg-butter hover:shadow-[var(--shadow-pop)] ${lift}`,
  text: "py-1 text-ink underline decoration-1 underline-offset-[6px] hover:decoration-turquoise hover:decoration-[3px]",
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
        <span className={cn(cls, "pointer-events-none cursor-not-allowed opacity-50 shadow-none")} aria-disabled="true">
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
