import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/data/products";

export function FeaturedCollection() {
  const featured = getFeaturedProducts().slice(0, 4);
  return (
    <section aria-labelledby="featured-title" className="bg-oat py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="featured-title"
            eyebrow="the collection"
            title="Little pieces for your little world"
            intro="Six pieces of cutlery, each with its own mix of beads on the handle."
          />
          <div className="shrink-0">
            <ButtonLink href="/collection" variant="secondary">
              See the whole collection
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
