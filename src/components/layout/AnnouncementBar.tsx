import Link from "next/link";
import { site } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-ink text-paper">
      <p className="shell py-2 text-center text-[0.8rem] tracking-wide">
        <Link href="/collection" className="underline-offset-4 hover:underline focus-visible:outline-paper">
          {site.announcement}
        </Link>
      </p>
    </div>
  );
}
