import Link from "next/link";
import { mainNav } from "@/data/site";
import { cn } from "@/lib/brand";

/** Presentational nav list — shared by the server fallback and the client (active-state) version. */
export function NavList({ activeHref }: { activeHref?: string }) {
  return (
    <ul className="flex items-center gap-1 lg:gap-3">
      {mainNav.map((item) => {
        const active = activeHref === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "eyebrow relative inline-block rounded-full px-3.5 py-2 transition-colors duration-200",
                active ? "bg-turquoise text-ink" : "hover:bg-butter",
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
