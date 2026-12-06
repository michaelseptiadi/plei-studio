import Link from "next/link";
import { site } from "@/data/site";

/**
 * Slim black strip at the very top with the announcement in small capitals.
 * It doesn't move: phones show it once, wider screens repeat it evenly across
 * the bar (the repeats are hidden from screen readers).
 */
export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-ink text-paper">
      <Link
        href="/collection"
        className="shell flex justify-center py-2 text-[0.68rem] uppercase leading-none tracking-[0.16em] hover:underline hover:underline-offset-4 focus-visible:-outline-offset-4 focus-visible:outline-paper md:justify-between"
      >
        <span>{site.announcement}</span>
        <span className="hidden md:inline" aria-hidden="true">
          {site.announcement}
        </span>
        <span className="hidden lg:inline" aria-hidden="true">
          {site.announcement}
        </span>
      </Link>
    </div>
  );
}
