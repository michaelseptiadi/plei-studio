import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { BG_CLASS, cn } from "@/lib/brand";
import type { Product } from "@/lib/types";

/**
 * Product card: the photo sits in a frame of the piece's own color. On hover
 * the card lifts, the photo cross-fades to a close-up of the handle and a
 * little handwritten note pops up.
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

  return (
    <article
      className={cn("group", className)}
      data-reveal
      suppressHydrationWarning
      style={{ "--d": `${(index % 4) * 80}ms` } as React.CSSProperties}
    >
      <Link href={`/collection/${product.slug}`} className="block rounded-2xl focus-visible:outline-offset-8">
        <div className="relative">
          <div
            className={cn(
              "frame p-2.5 transition-[translate,box-shadow] duration-300 ease-[var(--ease-bouncy)] group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-pop)] sm:p-3",
              BG_CLASS[product.color],
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.6rem]">
              <Photo
                image={main}
                sizes={sizes}
                className="absolute inset-0"
                imgClassName="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
              />
              {alt && (
                <Photo
                  image={{ ...alt, alt: "" }}
                  sizes={sizes}
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              )}
              <span className="eyebrow absolute left-2.5 top-2.5 rounded-full border-[1.5px] border-ink bg-paper px-2.5 py-0.5 text-[0.66rem]">
                No. {product.index}
              </span>
            </div>
          </div>

          {/* handwritten note that pops up on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-4 z-10 translate-y-2 rotate-[4deg] scale-90 rounded-md border-[1.5px] border-ink bg-paper px-2.5 pb-0.5 pt-1 font-display text-[1.6rem] leading-none opacity-0 transition-[opacity,translate,scale] duration-300 ease-[var(--ease-bouncy)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          >
            {product.note}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <Heading className="font-heading text-[2rem] leading-none">{product.name}</Heading>
            <p className="mt-2 text-[0.95rem] leading-snug">{product.tagline}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5 pt-1">
            <span className="eyebrow rounded-full border-[1.5px] border-ink px-2.5 py-0.5 text-[0.64rem]">{product.type}</span>
            {product.isPlaceholder && (
              <span className="pill" title="Name & details to be confirmed: edit src/data/products.ts">
                details tbc
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
