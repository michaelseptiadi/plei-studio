"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import { SocialIcon } from "@/components/layout/SocialIcon";
import { Photo } from "@/components/media/Photo";
import { beads } from "@/data/beads";
import { products } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { cn } from "@/lib/brand";
import type { Bead } from "@/lib/types";
import { HandlePreview, ROD_LENGTH, beadSpace, type PlacedBead } from "./HandlePreview";

/** The thinnest bead; once there's less room than this, the handle is full. */
const MIN_SPACE = Math.min(...beads.map((b) => beadSpace(b.look)));
/** A round bead, for the "room for about N more" hint. */
const ROUND_SPACE = 30.6;

/** The piece named in the link (?piece=<slug>), read in the browser only so the page itself stays static. */
const noSubscribe = () => () => {};
function readLinkedPiece() {
  const slug = new URLSearchParams(window.location.search).get("piece");
  return slug && products.some((p) => p.slug === slug) ? slug : null;
}

const chip = "eyebrow shrink-0 border px-3 py-2 font-normal transition-colors duration-200";

/**
 * Bead builder: pick a piece, tap beads in the library to slide them onto its
 * handle and see it drawn as you go, then send the piece and bead codes to
 * Plei on WhatsApp. Tap a bead on the handle (or its code) to take it off.
 *
 * Wide screens: the preview sits in a sticky column beside the library.
 * Small screens: the piece picker comes first and the preview follows you in
 * a bar pinned to the bottom of the screen.
 *
 * A piece can be preselected with ?piece=<slug>, as the piece pages do.
 */
export function BeadBuilder() {
  const [chosenPiece, setPieceSlug] = useState<string | null>(null);
  const linkedPiece = useSyncExternalStore(noSubscribe, readLinkedPiece, () => null);
  const pieceSlug = chosenPiece ?? linkedPiece ?? products[0].slug;
  const [items, setItems] = useState<PlacedBead[]>([]);
  const [announce, setAnnounce] = useState("");
  const uid = useRef(0);
  const idBase = useId().replace(/:/g, "");

  const piece = products.find((p) => p.slug === pieceSlug) ?? products[0];
  const used = items.reduce((sum, it) => sum + beadSpace(it.bead.look), 0);
  const room = ROD_LENGTH - used;
  const full = room < MIN_SPACE;
  const fits = (b: Bead) => beadSpace(b.look) <= room;
  const counts = new Map<string, number>();
  for (const it of items) counts.set(it.bead.id, (counts.get(it.bead.id) ?? 0) + 1);

  const codes = items.map((it) => it.bead.code);
  const status =
    items.length === 0
      ? "No beads yet. Tap one to start."
      : full
        ? `${items.length} beads. The handle is full.`
        : `${items.length} bead${items.length === 1 ? "" : "s"}. Room for about ${Math.max(1, Math.floor(room / ROUND_SPACE))} more.`;

  const message =
    items.length === 0
      ? "Hi Plei Studio! I'd like to ask about your beads."
      : `Hi Plei Studio! I'd love a ${piece.name} with these beads, in this order starting next to the head: ${codes.join(", ")}.`;
  const askLabel = items.length === 0 ? "Ask about beads" : "Ask about this handle";
  const previewLabel = `Preview of a ${piece.name}${items.length ? ` with ${codes.join(", ")}` : " with no beads yet"}`;

  function add(b: Bead) {
    if (!fits(b)) {
      setAnnounce(`${b.code} doesn't fit. The handle is full.`);
      return;
    }
    setItems((list) => [...list, { uid: ++uid.current, bead: b }]);
    setAnnounce(`Added ${b.code}.`);
  }
  function remove(id: number) {
    const it = items.find((x) => x.uid === id);
    setItems((list) => list.filter((x) => x.uid !== id));
    if (it) setAnnounce(`Removed ${it.bead.code}.`);
  }
  function undo() {
    const last = items.at(-1);
    if (last) remove(last.uid);
  }
  function clear() {
    setItems([]);
    setAnnounce("Cleared the handle.");
  }
  function surprise() {
    const next: PlacedBead[] = [];
    let left = ROD_LENGTH;
    for (let tries = 0; tries < 60 && left >= MIN_SPACE; tries++) {
      const b = beads[Math.floor(Math.random() * beads.length)];
      if (beadSpace(b.look) <= left) {
        next.push({ uid: ++uid.current, bead: b });
        left -= beadSpace(b.look);
      }
    }
    setItems(next);
    setAnnounce(`Surprise! ${next.map((it) => it.bead.code).join(", ")}.`);
  }

  const smallBtn =
    "eyebrow border border-ink/30 px-3 py-2 font-normal transition-colors duration-200 enabled:hover:border-ink enabled:hover:bg-ink enabled:hover:text-paper disabled:opacity-35";

  const askButton = (className?: string, label = askLabel) => (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2.5 border border-ink bg-ink font-bold text-paper transition-colors duration-200 hover:bg-turquoise hover:text-ink",
        className,
      )}
    >
      <SocialIcon platform="WhatsApp" className="h-[1.1rem] w-[1.1rem]" />
      {label}
      <span className="sr-only">{" (opens WhatsApp in a new tab)"}</span>
    </a>
  );

  return (
    <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
      {/* ── Builder panel ── */}
      <div className="lg:sticky lg:top-[6.5rem] lg:col-span-5">
        <fieldset>
          <legend className="eyebrow mb-3">1. Pick a piece</legend>
          <div className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
            {products.map((p) => (
              <button
                key={p.slug}
                type="button"
                aria-pressed={p.slug === pieceSlug}
                onClick={() => setPieceSlug(p.slug)}
                className={cn(chip, p.slug === pieceSlug ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink")}
              >
                {p.name}
              </button>
            ))}
          </div>
        </fieldset>

        <p className="eyebrow mb-3 mt-8">2. Tap beads to add them</p>

        {/* The full preview (wide screens) */}
        <div className="hidden bg-oat px-3 py-7 lg:block">
          <HandlePreview pieceSlug={pieceSlug} items={items} idPrefix={`${idBase}-lg`} onRemove={remove} label={previewLabel} className="block h-auto w-full" />
        </div>

        <p className="mt-4 text-[0.92rem]">{status}</p>

        {items.length > 0 && (
          <ol className="mt-3 flex flex-wrap gap-1.5" aria-label="Beads on the handle, starting next to the head">
            {items.map((it) => (
              <li key={it.uid}>
                <button
                  type="button"
                  onClick={() => remove(it.uid)}
                  className="inline-flex items-center gap-1.5 border border-ink/20 bg-paper px-2 py-1 text-[0.78rem] transition-colors hover:border-ink"
                  aria-label={`Remove ${it.bead.code}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full border border-ink/30" style={{ background: it.bead.look.colors[0] }} aria-hidden="true" />
                  {it.bead.code}
                  <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={undo} disabled={items.length === 0} className={smallBtn}>
            Undo
          </button>
          <button type="button" onClick={clear} disabled={items.length === 0} className={smallBtn}>
            Clear
          </button>
          <button type="button" onClick={surprise} className={smallBtn}>
            Surprise me
          </button>
        </div>

        <div className="mt-7 hidden lg:block">
          {askButton("px-6 py-3.5 text-[0.92rem]")}
          <p className="mt-3 text-[0.8rem] text-ink/70">A preview to play with. Real beads vary in size, so your handle may fit a few more or less.</p>
        </div>
      </div>

      {/* ── The library ── */}
      <div className="mt-10 lg:col-span-7 lg:mt-0">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8" aria-label="Bead library">
          {beads.map((b) => {
            const n = counts.get(b.id) ?? 0;
            const ok = fits(b);
            return (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => add(b)}
                  aria-disabled={!ok}
                  aria-label={`Add ${b.code} to the handle${n ? `, ${n} on it` : ""}`}
                  className={cn("group block w-full text-left focus-visible:outline-offset-4", !ok && "cursor-not-allowed")}
                >
                  <span className="relative block">
                    <Photo
                      image={b.image}
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
                      className={cn("aspect-square transition-opacity duration-200", !ok && n === 0 && "opacity-45")}
                      imgClassName="transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                    />
                    {n > 0 && (
                      <span className="absolute right-2 top-2 grid h-7 min-w-7 place-items-center bg-ink px-1.5 text-[0.75rem] font-bold text-paper" aria-hidden="true">
                        ×{n}
                      </span>
                    )}
                    <span
                      className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center border border-ink bg-paper text-[1.1rem] leading-none opacity-0 transition-opacity duration-200 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </span>
                  <span className="caption block">{b.code}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ── Pinned preview (small screens) ── */}
      <div className="sticky bottom-0 z-30 -mx-[var(--gutter)] mt-10 border-t border-ink/15 bg-paper/95 px-[var(--gutter)] pb-3 pt-2 backdrop-blur-[6px] lg:hidden">
        <HandlePreview pieceSlug={pieceSlug} items={items} idPrefix={`${idBase}-sm`} onRemove={remove} label={previewLabel} className="mx-auto block h-auto w-full max-w-[34rem]" />
        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="text-[0.78rem] leading-snug">
            {piece.name}
            <br />
            {items.length} bead{items.length === 1 ? "" : "s"}
            {full ? " · full" : ""}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={undo} disabled={items.length === 0} className={smallBtn}>
              Undo
            </button>
            {askButton("px-3.5 py-2.5 text-[0.8rem]", items.length ? "Ask us" : "Ask")}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
