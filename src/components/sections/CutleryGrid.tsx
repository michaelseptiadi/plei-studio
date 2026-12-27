import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * "The cutlery collection" laid out like page 2 of the 2026 catalogue:
 * three columns of square photos, with the handwritten title filling the
 * first two cells of the middle row and the fourth piece beside it.
 * On smaller screens the title comes first, then two columns of pieces.
 */
export function CutleryGrid() {
  const [first, second, third, fourth, ...rest] = products;
  const sizes = "(min-width: 1024px) 26vw, 50vw";

  return (
    <section aria-labelledby="collection-title" className="section pt-10 sm:pt-14 lg:pt-16">
      <div className="shell grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
        <div className="col-span-2 pb-2 lg:order-4 lg:self-center lg:pb-0">
          <h1 id="collection-title" className="enter font-display text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.25]" style={d(0)}>
            The cutlery
            <br />
            collection
          </h1>
          <p className="enter mt-5 text-[1rem] sm:text-[1.1rem]" style={d(80)}>
            Find your favourite.
          </p>
        </div>

        {[first, second, third].map((p, i) => (
          <div key={p.slug} className="lg:order-1">
            <ProductCard product={p} index={i} sizes={sizes} priority />
          </div>
        ))}
        <div className="lg:order-5">
          <ProductCard product={fourth} sizes={sizes} />
        </div>
        {rest.map((p, i) => (
          <div key={p.slug} className="lg:order-6">
            <ProductCard product={p} index={i} sizes={sizes} />
          </div>
        ))}
      </div>
    </section>
  );
}
