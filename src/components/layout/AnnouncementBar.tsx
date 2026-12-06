import Link from "next/link";
import { site } from "@/data/site";

/** Slim black strip at the very top with the announcement once, in small capitals. */
export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-ink text-paper">
      <Link
        href="/collection"
        className="shell flex justify-center py-2 text-[0.68rem] uppercase leading-none tracking-[0.16em] hover:underline hover:underline-offset-4 focus-visible:-outline-offset-4 focus-visible:outline-paper"
      >
        {site.announcement}
      </Link>
    </div>
  );
}
