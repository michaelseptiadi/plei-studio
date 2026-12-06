import { products } from "@/data/products";
import { HeroSwitcher } from "./HeroSwitcher";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Big title, one line about what Plei makes, then the photo switcher in a turquoise panel. */
export function HomeHero() {
  const items = products.map((p) => ({ slug: p.slug, index: p.index, type: p.type, tagline: p.tagline, image: p.images[0] }));

  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-8 sm:pt-12 lg:pb-20">
      <div className="shell">
        <h1
          id="hero-title"
          className="enter text-balance text-center font-display text-[clamp(2.1rem,6.4vw,5.2rem)] leading-[1.25]"
          style={d(0)}
        >
          Your table,
          <br />
          your little world.
        </h1>
        <p className="enter mx-auto mt-5 max-w-[34rem] text-center text-[0.95rem] leading-relaxed sm:text-base" style={d(80)}>
          Spoons, forks and knives with colorful beaded handles. Take some home, or bead your own with us.
        </p>

        <div className="enter" style={d(160)}>
          <HeroSwitcher items={items} />
        </div>
      </div>
    </section>
  );
}
