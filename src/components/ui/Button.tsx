import Link from "next/link";
import { cn } from "@/lib/brand";

type Variant = "primary" | "secondary" | "turquoise" | "text";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 font-body text-[0.95rem] font-bold tracking-wide transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-bouncy)]";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full border-[1.5px] border-ink bg-ink px-6 py-3.5 text-paper hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-print-turquoise)] active:translate-x-0 active:translate-y-0 active:shadow-none",
  turquoise:
    "rounded-full border-[1.5px] border-ink bg-turquoise px-6 py-3.5 text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-print)] active:translate-x-0 active:translate-y-0 active:shadow-none",
  secondary:
    "rounded-full border-[1.5px] border-ink bg-paper px-6 py-3.5 text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[var(--shadow-print)] active:translate-x-0 active:translate-y-0 active:shadow-none",
  text: "px-0.5 py-1 text-ink squiggle-ink",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 28 14"
      className="h-3.5 w-7 transition-transform duration-300 group-hover/btn:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 7.5c6-1.5 14-1 25-.5M20 1.5 26.5 7 20 12.5" />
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
      <span className="inline-flex flex-col items-start gap-1.5">
        <span className={cn(cls, "cursor-not-allowed opacity-60 hover:translate-0 hover:shadow-none")} aria-disabled="true">
          {children}
        </span>
        <span className="stamp border-turquoise text-ink">{placeholderNote ?? "link to be added"}</span>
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
        <span className="sr-only">(opens in a new tab)</span>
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
