"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Photo } from "@/components/media/Photo";
import { ArrowUpRight, pillLink } from "@/components/ui/ArrowUpRight";
import { cn } from "@/lib/brand";
import type { ImageAsset } from "@/lib/types";

export type SwitcherItem = { slug: string; index: string; type: string; tagline: string; image: ImageAsset };

/** How long each piece stays before moving to the next. Keep in step with `.progress-fill` in globals.css. */
const INTERVAL_MS = 5000;

const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeReduce(onChange: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Home hero viewer: a photo, the piece's number and line, and a row of
 * numbered thumbnails. It moves to the next piece every 5 seconds (a thin
 * line under the current thumbnail fills up as it waits). Tapping a thumbnail
 * jumps to that piece. The pause button stops it, keyboard focus on the
 * thumbnails pauses it, and it starts paused for people who prefer reduced motion.
 */
export function HeroSwitcher({ items }: { items: SwitcherItem[] }) {
  const [active, setActive] = useState(0);
  // null until the visitor presses play/pause; until then follow their motion setting
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reduceMotion = useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE).matches, () => false);
  const paused = choice ? choice === "pause" : reduceMotion;
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const playing = !paused && !keyboardFocus && items.length > 1;
  const item = items[active];

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % items.length), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [active, playing, items.length]);

  return (
    <div
      className="mt-8 rounded-[1.75rem] border-[1.5px] border-ink bg-turquoise p-3 sm:mt-10 sm:p-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-8"
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setKeyboardFocus(false);
      }}
    >
      {/* Every piece is stacked here and only the current one is shown */}
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border-[1.5px] border-ink bg-oat lg:col-span-4 lg:aspect-square">
        {items.map((it, i) => (
          <div
            key={it.slug}
            aria-hidden={i !== active}
            className={cn("absolute inset-0 transition-opacity duration-700 ease-[var(--ease-soft)]", i === active ? "opacity-100" : "opacity-0")}
          >
            <Photo image={it.image} sizes="(min-width: 1024px) 340px, 92vw" className="h-full w-full" priority={i === 0} />
          </div>
        ))}
      </div>

      <div className="px-1 pb-2 pt-6 lg:col-span-8 lg:p-0">
        {/* Announce changes only when the visitor is choosing, not every 5 seconds */}
        <div aria-live={playing ? "off" : "polite"}>
          <p className="text-[1.05rem] font-bold leading-none">
            No. {item.index}
            <span className="ml-2 text-[0.8rem] font-normal">· {item.type}</span>
          </p>
          <p className="mt-3 pl-[0.25em] font-heading text-[1.55rem] leading-[1.45] sm:text-[2rem] lg:min-h-[2.9em]">{item.tagline}</p>
        </div>

        <ul className="mt-6 grid grid-cols-6 gap-2 sm:gap-3 lg:max-w-[32rem]" aria-label="Pick a piece">
          {items.map((it, i) => (
            <li key={it.slug}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Show No. ${it.index}, ${it.type}`}
                className="group block w-full rounded-lg focus-visible:outline-offset-2"
              >
                <Photo
                  image={{ ...it.image, alt: "" }}
                  sizes="88px"
                  className={cn(
                    "aspect-[4/5] rounded-lg border-[1.5px] border-ink transition-[translate,box-shadow,opacity] duration-300 ease-[var(--ease-bouncy)]",
                    i === active ? "-translate-y-1 shadow-[3px_3px_0_0_var(--color-ink)]" : "opacity-70 group-hover:opacity-100",
                  )}
                />
                <span className={cn("mt-1.5 block text-center text-[0.7rem] leading-none", i === active ? "font-bold" : "")}>{it.index}</span>
                {/* Timer line: restarts whenever the piece changes or play resumes */}
                <span className="mx-auto mt-1.5 block h-[2px] w-full overflow-hidden rounded-full" aria-hidden="true">
                  {i === active && playing && <span key={`${active}-${playing}`} className="progress-fill block h-full w-full bg-ink" />}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/collection" className={cn(pillLink, "px-5 py-2.5")}>
            Explore the collection
            <ArrowUpRight />
          </Link>
          <Link href={`/collection/${item.slug}`} className="text-[0.85rem] font-bold underline decoration-ink/40 underline-offset-4 hover:decoration-ink">
            See No. {item.index}
          </Link>
          <button
            type="button"
            onClick={() => setChoice(paused ? "play" : "pause")}
            aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            className="grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-ink bg-paper transition-colors hover:bg-butter"
          >
            {paused ? (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M5 3.2v9.6L12.6 8z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <rect x="4" y="3" width="2.6" height="10" rx="0.8" />
                <rect x="9.4" y="3" width="2.6" height="10" rx="0.8" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
