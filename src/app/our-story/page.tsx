import type { Metadata } from "next";
import { CircleSticker } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderCopy } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandPerson, heroImages, moodWords, pillars, tableRules } from "@/data/content";
import { BG_CLASS, cn } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Plei Studio is a playful, nostalgia-inspired creative clubhouse celebrating self-expression and the joy of making imperfectly beautiful things.",
  alternates: { canonical: "/our-story" },
  openGraph: { title: "Our Story · Plei Studio", url: "/our-story" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const heroPhotos = [
  { image: heroImages.storyB, caption: "bead by bead", tilt: "-rotate-2 mt-8" },
  { image: heroImages.storyA, caption: "set the table", tilt: "rotate-1" },
  { image: heroImages.storyC, caption: "happy little mess", tilt: "rotate-2 mt-12" },
];
const MOOD_COLORS = ["bg-paper", "bg-butter", "bg-blush", "bg-sage", "bg-paper", "bg-butter"];

export default function OurStoryPage() {
  return (
    <>
      {/* ── Story hero ── */}
      <section aria-labelledby="story-title" className="pb-20 pt-12 lg:pb-28 lg:pt-20">
        <div className="shell text-center">
          <p className="eyebrow enter" style={d(0)}>
            our story
          </p>
          <h1 id="story-title" className="enter mx-auto mt-5 max-w-5xl font-display text-[3.5rem] leading-[0.95] sm:text-[5.1rem] lg:text-[6.1rem]" style={d(80)}>
            Hello, we&apos;re <span className="highlight">Plei.</span>
          </h1>
          <p className="enter mx-auto mt-8 max-w-xl text-lg leading-relaxed" style={d(160)}>
            A playful creative clubhouse, now making beaded cutlery for everyday tables.
          </p>
        </div>

        <ul className="shell enter mt-14 grid grid-cols-3 gap-3 sm:gap-5" style={d(240)}>
          {heroPhotos.map((p, i) => (
            <li key={p.caption} className={p.tilt}>
              <figure>
                <Photo image={p.image} sizes="(min-width: 1280px) 400px, 33vw" className="frame aspect-[4/5]" priority={i === 1} />
                <figcaption className="mt-2 font-hand text-[0.9rem] leading-[1.6] sm:text-[1.25rem]">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── The beginning ── */}
      <section aria-labelledby="beginning-title" className="bg-oat py-20 lg:py-28">
        <div className="shell grid items-start gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="beginning-title" eyebrow="chapter one" title="The beginning" size="md" />
          </div>

          <div className="space-y-8 lg:col-span-7 lg:col-start-6" data-reveal suppressHydrationWarning>
            <p className="font-heading text-[1.6rem] leading-[1.25] sm:text-[1.9rem]">
              Hands-on experiences, self-expression and the joy of making imperfectly beautiful things.
            </p>
            <PlaceholderCopy label="origin story to come">Our origin story will go here.</PlaceholderCopy>
            <p className="font-hand text-[1.3rem] leading-[1.6]">with love, the Plei Studio team</p>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section aria-labelledby="philosophy-title" className="section">
        <div className="shell">
          <SectionHeading
            id="philosophy-title"
            eyebrow="what we believe"
            title="Four little beliefs"
          />
          <ol className="mt-14 border-t border-ink/15">
            {pillars.map((p, i) => (
              <li
                key={p.title}
                className="grid gap-x-8 gap-y-3 border-b border-ink/15 py-8 sm:grid-cols-[5rem_1fr] lg:grid-cols-[5rem_1fr_1fr] lg:items-baseline"
                data-reveal
                suppressHydrationWarning
              >
                <span className={cn("grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-ink font-display text-[1.35rem]", BG_CLASS[p.color])} aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-[1.75rem] leading-tight sm:text-[2rem]">{p.title}</h3>
                </div>
                <p className="max-w-xl sm:col-start-2 lg:col-start-3">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The Plei personality ── */}
      <section aria-labelledby="personality-title" className="bg-turquoise py-20 lg:py-28">
        <div className="shell">
          <SectionHeading id="personality-title" eyebrow="the plei personality" title="If Plei Studio were a person…" />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* name tag */}
            <div className="lg:col-span-7" data-reveal suppressHydrationWarning>
              <div className="frame bg-paper">
                <div className="bg-blush px-6 pb-4 pt-5 text-center">
                  <p className="text-[2rem] font-bold leading-none tracking-[0.14em]">HELLO</p>
                  <p className="eyebrow mt-2">my name is</p>
                </div>
                <div className="border-y-[1.5px] border-ink px-6 py-6 text-center">
                  <p className="font-hand text-[2.9rem] leading-[1.6]">Plei</p>
                </div>
                <blockquote className="px-7 py-6 text-[1.05rem] leading-relaxed sm:px-9">
                  <p>“{brandPerson}”</p>
                </blockquote>
              </div>
            </div>

            {/* table rules */}
            <div className="lg:col-span-5" data-reveal suppressHydrationWarning style={d(100)}>
              <div className="frame bg-butter p-7 sm:p-8">
                <h3 className="font-heading text-[1.9rem] leading-none">Table rules</h3>
                <ol className="mt-5">
                  {tableRules.map((r, i) => (
                    <li key={r} className="flex gap-3 border-b border-dashed border-ink/30 py-3 font-hand text-[1.1rem] leading-[1.6] last:border-b-0">
                      <span>{i + 1}.</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* moodboard words */}
          <div className="mt-14" data-reveal suppressHydrationWarning>
            <p className="eyebrow">our mood, in words</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {moodWords.map((w, i) => (
                <li key={w} className={cn("rounded-full border-[1.5px] border-ink px-4 pb-[0.35em] pt-[0.05em] font-display text-[1.25rem] leading-snug", MOOD_COLORS[i % MOOD_COLORS.length])}>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Discover the collection ── */}
      <section aria-labelledby="discover-title" className="section">
        <div className="shell grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="relative lg:col-span-7" data-reveal suppressHydrationWarning>
            <Photo image={heroImages.handles} sizes="(min-width: 1024px) 55vw, 100vw" className="frame aspect-[16/10]" />
            <div className="absolute -right-3 -top-10 w-28 sm:w-32">
              <CircleSticker id="story-cta-sticker" text="come say hi ✿ come say hi ✿ " rotate={12} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <SectionHeading
              id="discover-title"
              eyebrow="now, the fun part"
              title="Discover the collection"
              size="md"
              intro="Spoons, a fork and a knife with colorful beaded handles."
            />
            <div className="mt-8">
              <ButtonLink href="/collection">Explore the Collection</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
