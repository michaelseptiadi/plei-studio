import Link from "next/link";
import { Photo } from "@/components/media/Photo";
import { cn } from "@/lib/brand";
import type { Product } from "@/lib/types";

/**
 * A piece as it appears in the catalogue: a square photo with no frame and
 * its name centered underneath. On hover the photo zooms in a touch and the
 * name is underlined.
 */
export function ProductCard({
  product,
  index = 0,
  sizes = "(min-width: 1024px) 30vw, 50vw",
  className,
  headingLevel = "h3",
  priority,
  reveal = true,
}: {
  product: Product;
  index?: number;
  sizes?: string;
  className?: string;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
  /** Fade in on scroll. Turn off inside a horizontal .scroll-row, which reveals as a whole. */
  reveal?: boolean;
}) {
  const Heading = headingLevel;

  return (
    <article
      className={cn("group", className)}
      data-reveal={reveal ? "" : undefined}
      suppressHydrationWarning
      style={reveal ? ({ "--d": `${(index % 3) * 80}ms` } as React.CSSProperties) : undefined}
    >
      <Link href={`/collection/${product.slug}`} className="block focus-visible:outline-offset-4">
        <Photo
          image={product.image}
          sizes={sizes}
          className="aspect-square"
          imgClassName="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
          priority={priority}
        />
        <Heading className="caption underline-offset-4 decoration-1 group-hover:underline">{product.name}</Heading>
      </Link>
    </article>
  );
}
