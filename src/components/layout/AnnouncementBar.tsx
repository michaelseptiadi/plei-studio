import Link from "next/link";
import { Doodle } from "@/components/brand/Doodles";
import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-ink text-paper">
      <p className="shell flex items-center justify-center gap-3 py-2 text-center text-[0.8rem] tracking-wide">
        <Doodle name="sparkle" className="h-3 w-3 shrink-0 text-turquoise" fill="currentColor" strokeWidth={4} />
        <Link href="/collection" className="underline-offset-4 hover:underline focus-visible:outline-paper">
          {site.announcement}
        </Link>
        <Doodle name="sparkle" className="h-3 w-3 shrink-0 text-turquoise" fill="currentColor" strokeWidth={4} />
      </p>
    </div>
  );
}
