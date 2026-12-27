import Link from "next/link";
import { BeadTile } from "@/components/product/BeadTile";
import { ArrowUpRight, textLink } from "@/components/ui/ArrowUpRight";
import { beadPreview, beads } from "@/data/beads";
import { cn } from "@/lib/brand";

/**
 * A handful of beads from the bead library, with a link to see them all.
 * Used on Home, the collection page and each piece's page.
 */
export function BeadPreview({
  title = "The bead library",
  line = `${beads.length} beads to choose from.`,
  className,
}: {
  title?: string;
  line?: string;
  className?: string;
}) {
  return (
    <section aria-labelledby="bead-preview-title" className={cn("section", className)}>
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
          <div data-reveal suppressHydrationWarning>
            <h2 id="bead-preview-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem] lg:text-[3.2rem]">
              {title}
            </h2>
            <p className="mt-3 text-[1rem] sm:text-[1.05rem]">{line}</p>
          </div>
          <Link href="/beads" className={textLink}>
            See all {beads.length} beads
            <ArrowUpRight />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-3 gap-x-4 gap-y-7 sm:gap-x-6 md:grid-cols-6 lg:mt-11 lg:gap-x-8">
          {beadPreview.map((b, i) => (
            <BeadTile key={b.id} bead={b} index={i} sizes="(min-width: 768px) 15vw, 30vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
