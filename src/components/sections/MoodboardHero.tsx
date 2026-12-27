import Link from "next/link";
import type { CSSProperties } from "react";
import { Photo } from "@/components/media/Photo";
import { ArrowUpRight, textLink } from "@/components/ui/ArrowUpRight";
import { beads } from "@/data/beads";
import { heroImages } from "@/data/content";
import { photos } from "@/data/photos";
import { getProduct } from "@/data/products";
import { cn } from "@/lib/brand";
import type { ImageAsset } from "@/lib/types";

/** [left, top, width] in % of the collage box. */
type Spot = [number, number, number];

type Print = {
  image: ImageAsset;
  /** Spot from lg up */
  desk: Spot;
  /** Spot below lg; prints without one only show from lg up */
  mob?: Spot;
  aspect?: string;
  /** Degrees. Kept tiny: just the way real prints never land quite square. */
  tilt?: number;
  z?: number;
  sizes: string;
  priority?: boolean;
};

type Word = { text: string; desk: [number, number]; mob?: [number, number] };

const product = (slug: string) => getProduct(slug)!.image;
const bowl = (id: string) => beads.find((b) => b.id === id)!.image;

/** The collage, back to front. */
const prints: Print[] = [
  // left
  { image: heroImages.intro, desk: [13, 13, 14], mob: [55, 1, 41], aspect: "aspect-[3/4]", tilt: -1.5, sizes: "(min-width: 1024px) 14vw, 41vw" },
  { image: heroImages.cover, desk: [24, 2, 17], mob: [3, 5, 50], aspect: "aspect-[3/4]", tilt: 1, z: 2, sizes: "(min-width: 1024px) 17vw, 50vw", priority: true },
  { image: product("regular-spoon"), desk: [12, 54, 15], mob: [5, 61, 40], tilt: -2, z: 1, sizes: "(min-width: 1024px) 15vw, 40vw" },
  { image: heroImages.storyC, desk: [28, 44, 14.5], tilt: 1.5, z: 3, sizes: "15vw" },
  { image: bowl("2461"), desk: [31, 72, 10.5], mob: [42, 85, 19], tilt: -1, z: 4, sizes: "(min-width: 1024px) 11vw, 19vw" },
  // middle
  { image: { src: photos.bowlDuo, alt: "Two beaded spoons resting in a small steel bowl on a cream cushion" }, desk: [44.5, 0, 12], aspect: "aspect-[3/4]", tilt: 1.5, sizes: "12vw" },
  { image: product("regular-fork"), desk: [42, 21, 16.5], mob: [53, 46, 44], tilt: -1, z: 2, sizes: "(min-width: 1024px) 17vw, 44vw" },
  { image: { src: photos.tableSet, alt: "A beaded fork, spoon and knife laid out together on a white table" }, desk: [44, 54, 12.5], aspect: "aspect-[3/4]", tilt: 2, z: 1, sizes: "13vw" },
  // right
  { image: heroImages.storyB, desk: [58.5, 4, 14], tilt: -1.5, sizes: "14vw" },
  { image: bowl("2531"), desk: [69.5, 31, 9], tilt: 2, z: 2, sizes: "9vw" },
  { image: product("tea-spoon"), desk: [56.5, 45, 14.5], tilt: 1, z: 1, sizes: "15vw" },
  { image: product("beer-opener"), desk: [75, 5, 13], tilt: 1.5, sizes: "13vw" },
  { image: heroImages.storyA, desk: [70, 48, 12.5], aspect: "aspect-[4/5]", tilt: -2, z: 1, sizes: "13vw" },
  { image: product("sugar-spoon"), desk: [80.5, 60, 11.5], tilt: 2.5, z: 2, sizes: "12vw" },
];

/** Mood words from the brand moodboard. */
const words: Word[] = [
  { text: "cozy", desk: [3.5, 26], mob: [3, -1] },
  { text: "creative\nexpression", desk: [3.5, 52] },
  { text: "playful whimsy", desk: [13, 92], mob: [64, 92] },
  { text: "eclectic editorial", desk: [45, 93] },
  { text: "scrapbook nostalgia", desk: [77, -1] },
  { text: "personal\nsentimentality", desk: [91.5, 34] },
];

function place(desk: number[], mob?: number[]) {
  return {
    className: mob
      ? "left-[var(--mx)] top-[var(--my)] lg:left-[var(--x)] lg:top-[var(--y)]"
      : "hidden left-[var(--x)] top-[var(--y)] lg:block",
    style: {
      "--x": `${desk[0]}%`,
      "--y": `${desk[1]}%`,
      ...(mob && { "--mx": `${mob[0]}%`, "--my": `${mob[1]}%` }),
    },
  };
}

/**
 * Home hero, built like the "Brand Moodboard" page of the Plei Studio brand
 * guideline: a handwritten title top left, then real Plei photos laid on the
 * crumpled paper like a pile of printed snapshots (thin paper border, soft
 * shadow, never quite straight), with the moodboard's small lowercase words
 * around them. Sizes are % of the collage box, so it scales like one picture.
 */
export function MoodboardHero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pb-4 pt-10 sm:pt-14 lg:pb-0">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h1 id="hero-title" className="enter shrink-0 font-display text-[clamp(2.4rem,6.2vw,5rem)] leading-[1.35]">
            Your table,
            <br />
            your little world.
          </h1>
          <div className="enter max-w-[24rem] lg:pb-3" style={{ "--d": "100ms" } as CSSProperties}>
            <p className="text-[0.98rem] leading-relaxed sm:text-[1.05rem]">
              Cutlery with colorful beaded handles, and a library of beads to choose from.
            </p>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/collection" className={textLink}>
                The collection
                <ArrowUpRight />
              </Link>
              <Link href="/beads" className={textLink}>
                Try the bead library
                <ArrowUpRight />
              </Link>
            </p>
          </div>
        </div>

        <div className="relative mx-auto mb-10 mt-10 aspect-[4/5] max-w-[34rem] lg:mb-0 lg:mt-12 lg:aspect-[16/8.4] lg:max-w-none">
          {prints.map((p, i) => {
            const at = place(p.desk, p.mob);
            return (
              <div
                key={i}
                className={cn("print enter absolute w-[var(--mw)] lg:w-[var(--w)]", at.className)}
                style={
                  {
                    ...at.style,
                    "--w": `${p.desk[2]}%`,
                    ...(p.mob && { "--mw": `${p.mob[2]}%` }),
                    "--d": `${i * 40}ms`,
                    rotate: p.tilt ? `${p.tilt}deg` : undefined,
                    zIndex: p.z,
                  } as CSSProperties
                }
              >
                <Photo image={p.image} sizes={p.sizes} className={p.aspect ?? "aspect-square"} priority={p.priority} />
              </div>
            );
          })}

          {words.map((w) => {
            const at = place(w.desk, w.mob);
            return (
              <span
                key={w.text}
                aria-hidden="true"
                className={cn("mood-label absolute whitespace-pre", at.className)}
                style={at.style as CSSProperties}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
