import Link from "next/link";
import { cn } from "@/lib/brand";
import type { NavItem } from "@/lib/types";

/** Presentational nav list — shared by the server fallback and the client (active-state) version. */
export function NavList({ items, activeHref, className }: { items: NavItem[]; activeHref?: string; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1 lg:gap-3", className)}>
      {items.map((item) => {
        const active = activeHref === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "eyebrow inline-block px-2 py-2 font-normal decoration-1 underline-offset-[6px] transition-colors duration-200 hover:underline",
                active && "underline",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
