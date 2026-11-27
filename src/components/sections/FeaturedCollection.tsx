import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/data/products";
import { Doodle } from "@/components/brand/Doodles";

export function FeaturedCollection() {
  const featured = getFeaturedProducts().slice(0, 4);
  return (
    <section aria-labelledby="featured-title" className="edge-wobble-y relative bg-oat py-28 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="featured-title"
            eyebrow="the collection"
            title="Little pieces for your little world"
            intro="Spoons, a fork and a knife, each with beaded handles and a lot of personality. Pick the one that feels like you — or invite the whole gang to dinner."
          />
          <div className="shrink-0" data-reveal suppressHydrationWarning>
            <ButtonLink href="/collection" variant="secondary">
              See the whole collection
            </ButtonLink>
          </div>
        </div>

        <div className="relative mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} className={i % 2 === 1 ? "lg:mt-14" : undefined} />
          ))}
          <Doodle
            name="arrow"
            className="pointer-events-none absolute -top-14 left-[18%] hidden h-12 w-24 rotate-[8deg] lg:block"
            strokeWidth={2.4}
          />
          <p
            className="pointer-events-none absolute -top-[4.6rem] left-[4%] hidden -rotate-6 font-display text-[1.9rem] leading-none lg:block"
            aria-hidden="true"
          >
            hover me!
          </p>
        </div>
      </div>
    </section>
  );
}
