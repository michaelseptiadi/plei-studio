import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { site } from "@/data/site";
import { cn } from "@/lib/brand";
import type { Product } from "@/lib/types";

const TILTS = [-1.6, 1.3, -0.9, 1.7, -1.2, 0.8];

/**
 * Product card: a printed photo that straightens up on hover, flips to the
 * close-up image and reveals a little hand-written note.
 */
export function ProductCard({
  product,
  index = 0,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className,
  headingLevel = "h3",
}: {
  product: Product;
  index?: number;
  sizes?: string;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const [main, alt] = product.images;
  const tilt = TILTS[index % TILTS.length];

  return (
    <article
      className={cn("group relative", className)}
      data-reveal suppressHydrationWarning
      style={{ "--d": `${(index % 4) * 90}ms`, "--tilt": `${tilt}deg` } as React.CSSProperties}
    >
      <Link href={`/collection/${product.slug}`} className="block rounded-xl focus-visible:outline-offset-8">
        <div className="relative rotate-[var(--tilt)] transition-[rotate,translate] duration-500 ease-[var(--ease-bouncy)] group-hover:-translate-y-1.5 group-hover:rotate-0 group-focus-visible:rotate-0">
          <div className="card-print relative aspect-[4/5] overflow-hidden shadow-[3px_3px_0_0_#000] transition-shadow duration-500 group-hover:shadow-[var(--shadow-print-lg)]">
            <Photo image={main} sizes={sizes} className="absolute inset-0" tag={false} />
            {alt && (
              <Photo
                image={alt}
                sizes={sizes}
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                tag={false}
              />
            )}
            <span className="eyebrow absolute left-3 top-3 z-[1] rounded-full border-[1.5px] border-ink bg-paper px-2.5 py-0.5 text-[0.68rem]">
              No. {product.index}
            </span>
            {!main.src && site.showPlaceholderTags && (
              <span className="stamp absolute bottom-3 left-3 z-[1] bg-paper/90">photo to come</span>
            )}
          </div>

          {/* hand-written note that pops up on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-5 z-10 translate-y-2 rotate-[5deg] scale-90 rounded-[4px] border-[1.5px] border-ink bg-butter px-2.5 pb-0.5 pt-1 font-display text-[1.65rem] leading-none opacity-0 shadow-[2px_2px_0_0_#000] transition-[opacity,translate,scale] duration-300 ease-[var(--ease-bouncy)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          >
            {product.note}
          </span>
        </div>

        <div className="mt-6 flex items-start justify-between gap-3 px-1">
          <div>
            <Heading className="font-heading text-[1.9rem] leading-none">{product.name}</Heading>
            <p className="mt-2.5 text-[0.95rem] leading-snug">{product.tagline}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5 pt-1">
            <span className="eyebrow rounded-full border-[1.5px] border-ink px-2.5 py-0.5 text-[0.66rem]">{product.type}</span>
            {product.isPlaceholder && (
              <span className="stamp border-teal" title="Placeholder product — replace in src/data/products.ts">
                sample
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
