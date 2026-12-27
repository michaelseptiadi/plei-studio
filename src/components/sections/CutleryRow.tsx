import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowUpRight, textLink } from "@/components/ui/ArrowUpRight";
import { ScrollButtons } from "@/components/ui/ScrollButtons";
import { products } from "@/data/products";

/**
 * Home: every piece in one swipeable row of square photos with centered
 * names (arrows on desktop), under the catalogue's title and line.
 */
export function CutleryRow() {
  return (
    <section aria-labelledby="cutlery-title" className="section">
      <div className="shell flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
        <div data-reveal suppressHydrationWarning>
          <h2 id="cutlery-title" className="font-heading text-[2.1rem] leading-[1.3] sm:text-[2.8rem] lg:text-[3.2rem]">
            The cutlery collection
          </h2>
          <p className="mt-3 text-[1rem] sm:text-[1.05rem]">Find your favourite.</p>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/collection" className={textLink}>
            See all {products.length}
            <ArrowUpRight />
          </Link>
          <ScrollButtons targetId="cutlery-row" className="hidden md:flex" />
        </div>
      </div>

      {/* The row fades in as one piece. Cards past the right edge are clipped
          by the row, so they'd never reach the viewport to reveal themselves. */}
      <ul
        id="cutlery-row"
        aria-label="Pieces in the collection"
        className="scroll-row mt-9 gap-4 sm:gap-6 lg:mt-11 lg:gap-8"
        data-reveal
        suppressHydrationWarning
      >
        {products.map((p) => (
          <li key={p.slug} className="w-[62vw] max-w-[17rem] sm:w-[16rem] lg:w-[18rem]">
            <ProductCard product={p} reveal={false} sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 62vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
