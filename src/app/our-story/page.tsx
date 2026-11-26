import type { Metadata } from "next";
import { Doodle } from "@/components/brand/Doodles";
import { CircleSticker, TagSticker, Tape } from "@/components/brand/Sticker";
import { Photo } from "@/components/media/Photo";
import { Polaroid } from "@/components/media/Polaroid";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderCopy } from "@/components/ui/Fillable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandPerson, brandStatement, heroImages, moodWords, personTraits, pillars, tableRules } from "@/data/content";
import { BG_CLASS, cn } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Plei Studio is a playful, nostalgia-inspired creative clubhouse celebrating self-expression and the joy of making imperfectly beautiful things.",
  alternates: { canonical: "/our-story" },
  openGraph: { title: "Our Story · Plei Studio", url: "/our-story" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const STICKER_COLORS = ["paper", "butter", "blush", "sage", "paper", "butter"] as const;

export default function OurStoryPage() {
  return (
    <>
      {/* ── Story hero ── */}
      <section aria-labelledby="story-title" className="relative pb-24 pt-12 lg:pb-32 lg:pt-16">
        <div className="shell text-center">
          <p className="eyebrow enter" style={d(0)}>
            our story
          </p>
          <h1 id="story-title" className="enter mx-auto mt-5 max-w-5xl font-display text-[4.6rem] leading-[0.8] sm:text-[7rem] lg:text-[8.8rem]" style={d(90)}>
            Hello, we&apos;re{" "}
            <span className="relative inline-block">
              Plei
              <Doodle name="sparkle" className="absolute -right-9 -top-3 h-9 w-9 sm:-right-12 sm:h-12 sm:w-12" fill="var(--color-turquoise)" strokeWidth={4} />
            </span>
            .
          </h1>
          <p className="enter mx-auto mt-8 max-w-xl text-lg leading-relaxed" style={d(200)}>
            A playful, nostalgia-inspired creative clubhouse — for people who collect little joys, host little
            gatherings and believe the best things are a bit imperfect.
          </p>
        </div>

        <div className="shell relative mt-16">
          <div className="relative mx-auto flex max-w-5xl items-start justify-center">
            <div className="drop -mr-[5%] mt-10 w-[38%] sm:mt-14 sm:w-[31%]" style={{ ...d(250), "--r": "-6deg", transform: "rotate(var(--r))" } as React.CSSProperties}>
              <Polaroid image={heroImages.storyB} caption="handmade gifts" sizes="(min-width: 640px) 30vw, 50vw" aspect="aspect-square" tape="blush" tag={false} />
            </div>
            <div className="drop relative z-[1] w-[40%] sm:w-[33%]" style={{ ...d(120), "--r": "2deg", transform: "rotate(var(--r))" } as React.CSSProperties}>
              <Polaroid image={heroImages.storyA} caption="little gatherings" sizes="(min-width: 640px) 30vw, 60vw" tape="turquoise" priority />
            </div>
            <div className="drop -ml-[5%] mt-16 w-[38%] sm:mt-20 sm:w-[31%]" style={{ ...d(380), "--r": "7deg", transform: "rotate(var(--r))" } as React.CSSProperties}>
              <Polaroid image={heroImages.storyC} caption="making things" sizes="(min-width: 640px) 30vw, 50vw" aspect="aspect-square" tape="butter" tag={false} />
            </div>
          </div>
        </div>
      </section>

      {/* ── The beginning ── */}
      <section aria-labelledby="beginning-title" className="edge-wobble-y bg-oat py-24 lg:py-32">
        <div className="shell grid items-start gap-x-14 gap-y-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeading id="beginning-title" eyebrow="chapter one" title="The beginning" size="md" />
            <p className="mt-6" data-reveal suppressHydrationWarning>
              Every clubhouse starts somewhere — a kitchen table, a box of beads, a group chat full of ideas.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6" data-reveal suppressHydrationWarning style={{ "--reveal-rotate": "2deg" } as React.CSSProperties}>
            <div className="lined-paper card-print relative rotate-[0.8deg] px-6 pb-12 pl-16 pt-10 shadow-[var(--shadow-print-lg)] sm:pl-20 sm:pr-12">
              <Tape className="-top-3 left-1/2 -ml-12" color="turquoise" rotate={-3} />
              <p className="font-display text-[2.6rem] leading-none">Dear friend,</p>
              <div className="mt-6 space-y-5 leading-8">
                <p>{brandStatement}</p>
                <PlaceholderCopy label="origin story to come" className="leading-7">
                  This is where the Plei Studio origin story will live: how it started, who started it and the little
                  moment that sparked it all — and how that spark found its way onto the dinner table. To be written by
                  the Plei Studio team.
                </PlaceholderCopy>
              </div>
              <p className="mt-8 font-display text-[2.2rem] leading-none">
                with love,
                <br />
                the Plei Studio team
              </p>
              <Doodle name="heart" className="absolute -top-5 right-5 h-12 w-12 -rotate-12 sm:bottom-8 sm:right-8 sm:top-auto" fill="var(--color-blush)" strokeWidth={3.5} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section aria-labelledby="philosophy-title" className="py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            id="philosophy-title"
            align="center"
            eyebrow="what we believe"
            title="Four little beliefs"
            intro="The things we keep coming back to — in the studio, at the table and everywhere in between."
          />
          <ol className="mx-auto mt-16 max-w-5xl space-y-8">
            {pillars.map((p, i) => (
              <li
                key={p.title}
                data-reveal suppressHydrationWarning
                className={cn("flex", i % 2 === 1 ? "justify-end" : "justify-start")}
                style={d(60)}
              >
                <div
                  className={cn(
                    "card-print relative grid w-full gap-6 p-7 shadow-[var(--shadow-print)] transition-[rotate] duration-500 ease-[var(--ease-bouncy)] hover:rotate-0 sm:grid-cols-[auto_1fr] sm:items-center sm:p-9 md:w-[82%]",
                    BG_CLASS[p.color],
                    i % 2 === 1 ? "rotate-[1deg]" : "rotate-[-1deg]",
                  )}
                >
                  <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                    <span className="font-display text-[4.5rem] leading-[0.7]" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <Doodle name={p.doodle} className="h-10 w-10" fill="var(--color-paper)" strokeWidth={4.5} />
                  </div>
                  <div>
                    <p className="eyebrow text-[0.7rem]">{p.kicker}</p>
                    <h3 className="mt-1 font-heading text-[2.2rem] leading-tight sm:text-[2.6rem]">{p.title}</h3>
                    <p className="mt-2 max-w-xl">{p.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── The Plei personality ── */}
      <section aria-labelledby="personality-title" className="edge-wobble-y relative bg-turquoise py-24 lg:py-32">
        <div className="shell">
          <SectionHeading
            id="personality-title"
            eyebrow="the plei personality"
            title={
              <>
                If Plei Studio <span className="squiggle-ink">were a person</span>…
              </>
            }
          />

          <div className="mt-16 grid items-start gap-12 lg:grid-cols-12">
            {/* name tag */}
            <div className="lg:col-span-5" data-reveal="pop" suppressHydrationWarning style={{ "--r": "-3deg" } as React.CSSProperties}>
              <div className="relative -rotate-3 overflow-hidden rounded-2xl border-[1.5px] border-ink bg-paper shadow-[var(--shadow-print-lg)]">
                <div className="bg-blush px-6 pb-4 pt-5 text-center">
                  <p className="font-heading text-5xl leading-none">HELLO</p>
                  <p className="eyebrow mt-1">my name is</p>
                </div>
                <div className="border-y-[1.5px] border-ink px-6 py-8 text-center">
                  <p className="font-display text-[5rem] leading-[0.8]">Plei</p>
                </div>
                <blockquote className="px-7 py-6 text-[1.02rem] leading-relaxed">
                  <p>“{brandPerson}”</p>
                </blockquote>
              </div>
            </div>

            {/* checklist */}
            <div className="lg:col-span-4" data-reveal suppressHydrationWarning style={d(120)}>
              <p className="font-display text-[2.4rem] leading-none">things plei loves:</p>
              <ul className="mt-6 space-y-3.5">
                {personTraits.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[1.02rem]">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[4px] border-[1.5px] border-ink bg-paper">
                      <Doodle name="check" className="h-3.5 w-4" strokeWidth={6} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* table rules poster */}
            <div className="lg:col-span-3" data-reveal="pop" suppressHydrationWarning style={{ ...d(220), "--r": "3deg" } as React.CSSProperties}>
              <div className="card-print relative rotate-3 bg-butter p-6 shadow-[var(--shadow-print)]">
                <Tape className="-top-3 left-1/2 -ml-12" color="blush" rotate={4} />
                <p className="font-heading text-[2.3rem] leading-none">Table rules</p>
                <ol className="mt-5 space-y-3 font-display text-[1.75rem] leading-[1.05]">
                  {tableRules.map((r, i) => (
                    <li key={r} className="flex gap-2">
                      <span>{i + 1}.</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* moodboard words */}
          <div className="mt-20">
            <p className="eyebrow text-center">our mood, in words</p>
            <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-4">
              {moodWords.map((w, i) => (
                <li key={w} data-reveal="pop" suppressHydrationWarning style={{ "--d": `${i * 60}ms`, "--r": `${[-4, 3, -2, 5, -3, 2][i]}deg` } as React.CSSProperties}>
                  <TagSticker color={STICKER_COLORS[i]} rotate={[-4, 3, -2, 5, -3, 2][i]}>
                    {w}
                  </TagSticker>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Discover the collection ── */}
      <section aria-labelledby="discover-title" className="py-24 lg:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-7" data-reveal suppressHydrationWarning>
            <Photo image={heroImages.collection} wide sizes="(min-width: 1024px) 55vw, 100vw" className="card-print aspect-[16/10] shadow-[var(--shadow-print-lg)]" />
            <div className="absolute -right-3 -top-10 w-28 sm:w-32">
              <CircleSticker id="story-cta-sticker" text="come say hi ✿ come say hi ✿ " color="butter" rotate={12} center={<Doodle name="smile" className="h-9 w-9" fill="var(--color-paper)" strokeWidth={4} />} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <SectionHeading id="discover-title" eyebrow="now, the fun part" title="Discover the collection" size="md" />
            <p className="mt-6" data-reveal suppressHydrationWarning>
              Our story continues at the table. Meet the spoons, forks and teaspoons ready to bring a little play to your
              everyday.
            </p>
            <div className="mt-8" data-reveal suppressHydrationWarning>
              <ButtonLink href="/collection">Explore the Collection</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
