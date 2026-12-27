import type { Bead, BeadLook, BeadShape } from "@/lib/types";

/**
 * A piece lying flat, seen from above like the catalogue photos, drawn in SVG.
 * Left to right: the chrome end finial, the rod with its beads, the chrome
 * collar, then the flat steel neck and the head.
 *
 * Two kinds of hardware, as in the photos:
 *   - ornate (fork, regular spoon, both butter knives, beer opener): a mushroom
 *     cap and bell at the end, a bell collar with a rim, waist and flared base
 *   - simple (tea spoon, sugar spoon): a ball at the end, a slim flared tube collar
 * Beads stack from the collar outwards, the way they slide down the rod.
 *
 * Sizes are in viewBox units; only proportions matter.
 */

export const VIEW_W = 460;
export const VIEW_H = 96;
const CY = VIEW_H / 2;
const ROD_START = 40;
const ROD_END = 262;
const GAP = 0.6;

/** How much rod there is for beads. */
export const ROD_LENGTH = ROD_END - ROD_START;

/** Width along the rod × height, per bead shape. */
export const BEAD_SIZE: Record<BeadShape, [w: number, h: number]> = {
  round: [30, 30],
  small: [20, 20],
  disc: [15, 30],
  ring: [11, 30],
  tube: [36, 24],
  oval: [40, 27],
  cube: [27, 27],
};

/** Rod length a bead takes up, including the little gap after it. */
export const beadSpace = (look: BeadLook) => BEAD_SIZE[look.shape][0] + GAP;

type HeadKind = "fork" | "spoon" | "serrated" | "spreader" | "teaspoon" | "sugar" | "opener";
type Piece = { head: HeadKind; hardware: "ornate" | "simple" };

/** Head and hardware for each piece in src/data/products.ts. */
const PIECES: Record<string, Piece> = {
  "regular-fork": { head: "fork", hardware: "ornate" },
  "regular-spoon": { head: "spoon", hardware: "ornate" },
  "butter-knife-a": { head: "serrated", hardware: "ornate" },
  "butter-knife-b": { head: "spreader", hardware: "ornate" },
  "tea-spoon": { head: "teaspoon", hardware: "simple" },
  "sugar-spoon": { head: "sugar", hardware: "simple" },
  "beer-opener": { head: "opener", hardware: "ornate" },
};

export type PlacedBead = { uid: number; bead: Bead };

type Paint = { chrome: string; steel: string; bowl: string; blade: string; beadShade: string; soft: string };

export function HandlePreview({
  pieceSlug,
  items,
  idPrefix,
  onRemove,
  label,
  className,
}: {
  pieceSlug: string;
  items: PlacedBead[];
  /** Unique per instance, for gradient, filter and clip ids. */
  idPrefix: string;
  onRemove?: (uid: number) => void;
  label: string;
  className?: string;
}) {
  const id = (s: string) => `${idPrefix}-${s}`;
  const url = (s: string) => `url(#${id(s)})`;
  const paint: Paint = {
    chrome: url("chrome"),
    steel: url("steel"),
    bowl: url("bowl"),
    blade: url("blade"),
    beadShade: url("bead-shade"),
    soft: url("soft"),
  };
  const piece = PIECES[pieceSlug] ?? PIECES["regular-spoon"];
  const headStart = piece.hardware === "ornate" ? ROD_END + 42 : ROD_END + 30;

  // Lay beads out from the collar towards the end.
  const placed: Array<PlacedBead & { x: number; w: number; h: number; nth: number }> = [];
  const seen = new Map<string, number>();
  let cursor = ROD_END;
  for (const item of items) {
    const [w, h] = BEAD_SIZE[item.bead.look.shape];
    const nth = seen.get(item.bead.id) ?? 0;
    seen.set(item.bead.id, nth + 1);
    cursor -= w;
    placed.push({ ...item, x: cursor, w, h, nth });
    cursor -= GAP;
  }

  return (
    <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img" aria-label={label} className={className}>
      <defs>
        {/* Polished chrome: sharp light and dark bands */}
        <linearGradient id={id("chrome")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.12" stopColor="#c4c7ca" />
          <stop offset="0.26" stopColor="#ffffff" />
          <stop offset="0.44" stopColor="#44484c" />
          <stop offset="0.62" stopColor="#9a9ea2" />
          <stop offset="0.8" stopColor="#eceeef" />
          <stop offset="1" stopColor="#585c60" />
        </linearGradient>
        {/* Brushed stainless steel for the flat parts */}
        <linearGradient id={id("steel")} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#eef0f0" />
          <stop offset="0.35" stopColor="#c3c6c7" />
          <stop offset="0.6" stopColor="#dfe1e1" />
          <stop offset="1" stopColor="#8f9395" />
        </linearGradient>
        {/* A spoon bowl: darker towards the rim, like the hollow catching light */}
        <radialGradient id={id("bowl")} cx="0.55" cy="0.55" r="0.62" fx="0.6" fy="0.62">
          <stop offset="0" stopColor="#e9ebeb" />
          <stop offset="0.45" stopColor="#b9bcbe" />
          <stop offset="0.8" stopColor="#7e8285" />
          <stop offset="1" stopColor="#c9cccd" />
        </radialGradient>
        {/* Dark gunmetal knife blades */}
        <linearGradient id={id("blade")} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#7a7e82" />
          <stop offset="0.3" stopColor="#3a3d40" />
          <stop offset="0.7" stopColor="#222426" />
          <stop offset="1" stopColor="#141516" />
        </linearGradient>
        {/* Light and shadow over any bead color, so it reads as round and glossy */}
        <radialGradient id={id("bead-shade")} cx="0.5" cy="0.5" r="0.62" fx="0.34" fy="0.28">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.42" />
        </radialGradient>
        <filter id={id("soft")} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id={id("shadow")} x="-5%" y="-30%" width="115%" height="180%">
          <feDropShadow dx="2.5" dy="4" stdDeviation="2.6" floodColor="#000" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter={url("shadow")}>
        {/* rod: a thin chrome pin */}
        <rect x={ROD_START - 4} y={CY - 2.2} width={ROD_LENGTH + 8} height={4.4} rx={2.2} fill={paint.chrome} stroke="#55595d" strokeWidth={0.4} />

        {piece.hardware === "ornate" ? <OrnateEnd paint={paint} /> : <BallEnd paint={paint} />}

        <Head kind={piece.head} x0={headStart} paint={paint} />

        {piece.hardware === "ornate" ? <OrnateCollar paint={paint} /> : <TubeCollar paint={paint} />}

        {placed.map((p, i) => (
          <g key={p.uid} className={onRemove ? "bead-drop cursor-pointer" : "bead-drop"} onClick={onRemove ? () => onRemove(p.uid) : undefined}>
            <BeadSvg look={p.bead.look} x={p.x} w={p.w} h={p.h} nth={p.nth} seed={i} clipId={id(`clip-${p.uid}`)} paint={paint} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ── Hardware ────────────────────────────────────────────────────────────── */

const chromeLine = { stroke: "#4e5256", strokeWidth: 0.5, strokeLinejoin: "round" as const };

/** Mushroom cap, short stem and a bell with a rim, ending where the rod starts. */
function OrnateEnd({ paint }: { paint: Paint }) {
  const r = ROD_START; // bell rim sits right at the rod
  return (
    <g fill={paint.chrome} {...chromeLine}>
      <rect x={4} y={CY - 10} width={5} height={20} rx={2.2} />
      <path d={`M9 ${CY - 4} C13 ${CY - 4} 14 ${CY - 5.5} 17 ${CY - 7} L17 ${CY + 7} C14 ${CY + 5.5} 13 ${CY + 4} 9 ${CY + 4} Z`} />
      <path d={`M15 ${CY - 5} C16 ${CY - 13} 23 ${CY - 15} ${r - 4} ${CY - 13.5} L${r - 4} ${CY + 13.5} C23 ${CY + 15} 16 ${CY + 13} 15 ${CY + 5} Z`} />
      <rect x={r - 6} y={CY - 15} width={4.5} height={30} rx={2} />
    </g>
  );
}

/** Rim, bell, waist and a flared base, mirroring the end finial. */
function OrnateCollar({ paint }: { paint: Paint }) {
  const x = ROD_END;
  return (
    <g fill={paint.chrome} {...chromeLine}>
      <path d={`M${x + 22} ${CY - 5} L${x + 32} ${CY - 5} C${x + 35} ${CY - 5} ${x + 36} ${CY - 8} ${x + 38} ${CY - 10} L${x + 38} ${CY + 10} C${x + 36} ${CY + 8} ${x + 35} ${CY + 5} ${x + 32} ${CY + 5} L${x + 22} ${CY + 5} Z`} />
      <rect x={x + 37} y={CY - 11} width={5} height={22} rx={2} />
      <path d={`M${x + 4} ${CY - 13} C${x + 10} ${CY - 15} ${x + 18} ${CY - 15} ${x + 24} ${CY - 6} L${x + 24} ${CY + 6} C${x + 18} ${CY + 15} ${x + 10} ${CY + 15} ${x + 4} ${CY + 13} Z`} />
      <rect x={x + 1.5} y={CY - 15} width={4.5} height={30} rx={2} />
    </g>
  );
}

/** A plain chrome ball, as on the tea and sugar spoons. */
function BallEnd({ paint }: { paint: Paint }) {
  return (
    <g fill={paint.chrome} {...chromeLine}>
      <rect x={26} y={CY - 4} width={ROD_START - 24} height={8} rx={2} />
      <circle cx={18} cy={CY} r={11} />
      <ellipse cx={14.5} cy={CY - 4.5} rx={4} ry={2.4} fill="#fff" stroke="none" opacity={0.85} />
    </g>
  );
}

/** A slim tube with flared ends. */
function TubeCollar({ paint }: { paint: Paint }) {
  const x = ROD_END;
  return (
    <path
      d={`M${x + 1} ${CY - 8.5} L${x + 4} ${CY - 6} L${x + 25} ${CY - 6} L${x + 30} ${CY - 8} L${x + 30} ${CY + 8} L${x + 25} ${CY + 6} L${x + 4} ${CY + 6} L${x + 1} ${CY + 8.5} Z`}
      fill={paint.chrome}
      {...chromeLine}
    />
  );
}

/* ── Beads ───────────────────────────────────────────────────────────────── */

function outline(shape: BeadShape, x: number, w: number, h: number, props: React.SVGProps<SVGElement>) {
  const y = CY - h / 2;
  if (shape === "round" || shape === "small" || shape === "oval") {
    return <ellipse cx={x + w / 2} cy={CY} rx={w / 2} ry={h / 2} {...(props as React.SVGProps<SVGEllipseElement>)} />;
  }
  const r = shape === "cube" ? 4 : shape === "tube" ? 7 : Math.min(w, h) * 0.45;
  return <rect x={x} y={y} width={w} height={h} rx={r} {...(props as React.SVGProps<SVGRectElement>)} />;
}

/** Small deterministic "random" numbers, so the same bead always looks the same. */
function rand(seed: number, n: number) {
  const v = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function BeadSvg({
  look,
  x,
  w,
  h,
  nth,
  seed,
  clipId,
  paint,
}: {
  look: BeadLook;
  x: number;
  w: number;
  h: number;
  /** How many of this same bead come before it on the handle (picks the color in a mix). */
  nth: number;
  seed: number;
  clipId: string;
  paint: Paint;
}) {
  const base = look.pattern === "mix" ? look.colors[nth % look.colors.length] : look.colors[0];
  const accent = look.accent;
  const top = CY - h / 2;
  const flip = seed % 2 === 0 ? 1 : -1;

  let pattern: React.ReactNode = null;
  if (accent && (look.pattern === "speckle" || look.pattern === "mix")) {
    const count = look.pattern === "mix" ? 3 : Math.round(w / 4) + 2;
    pattern = Array.from({ length: count }, (_, k) => (
      <ellipse
        key={k}
        cx={x + 2 + rand(seed + nth, k) * (w - 4)}
        cy={top + 3 + rand(seed + nth, k + 9) * (h - 6)}
        rx={Math.max(0.9, h * (0.04 + rand(seed, k + 3) * 0.05))}
        ry={Math.max(0.8, h * (0.035 + rand(seed, k + 5) * 0.04))}
        fill={accent}
        opacity={0.85}
      />
    ));
  } else if (accent && look.pattern === "swirl") {
    pattern = (
      <path
        d={`M${x - 2} ${CY + flip * h * 0.2} C${x + w * 0.3} ${CY - flip * h * 0.5}, ${x + w * 0.65} ${CY + flip * h * 0.55}, ${x + w + 2} ${CY - flip * h * 0.08}`}
        fill="none"
        stroke={accent}
        strokeWidth={h * 0.18}
        strokeLinecap="round"
        opacity={0.6}
        filter={paint.soft}
      />
    );
  } else if (accent && look.pattern === "stripe") {
    pattern = (
      <g fill="none" stroke={accent} strokeWidth={1.8} opacity={0.95}>
        <path d={`M${x + w * 0.22} ${top - 1} Q${x + w * 0.52} ${CY} ${x + w * 0.22} ${top + h + 1}`} />
        <path d={`M${x + w * 0.78} ${top - 1} Q${x + w * 0.48} ${CY} ${x + w * 0.78} ${top + h + 1}`} />
      </g>
    );
  } else if (accent && look.pattern === "ribbed") {
    pattern = (
      <g fill="none" stroke={accent} strokeWidth={1.4} opacity={0.7}>
        {[0.2, 0.4, 0.6, 0.8].map((f) => (
          <path key={f} d={`M${x + w * f} ${top} Q${x + w * (f + (f - 0.5) * 0.35)} ${CY} ${x + w * f} ${top + h}`} />
        ))}
      </g>
    );
  } else if (accent && look.pattern === "metal") {
    pattern = (
      <>
        <rect x={x} y={top + h * 0.1} width={w} height={h * 0.2} fill={accent} opacity={0.9} />
        <rect x={x} y={top + h * 0.5} width={w} height={h * 0.16} fill="#55585b" opacity={0.6} />
      </>
    );
  }

  return (
    <>
      <clipPath id={clipId}>{outline(look.shape, x, w, h, {})}</clipPath>
      {outline(look.shape, x, w, h, { fill: base })}
      <g clipPath={`url(#${clipId})`}>
        {pattern}
        <rect x={x} y={top} width={w} height={h} fill={paint.beadShade} />
        {/* a little light coming back up from the table */}
        <ellipse cx={x + w * 0.55} cy={top + h * 0.95} rx={w * 0.32} ry={h * 0.12} fill="#fff" opacity={0.16} filter={paint.soft} />
        {/* the shine */}
        <ellipse cx={x + w * 0.33} cy={top + h * 0.25} rx={Math.max(2, w * 0.17)} ry={Math.max(1.3, h * 0.08)} fill="#fff" opacity={0.85} />
        <ellipse cx={x + w * 0.36} cy={top + h * 0.3} rx={Math.max(3, w * 0.3)} ry={h * 0.16} fill="#fff" opacity={0.18} filter={paint.soft} />
      </g>
      {outline(look.shape, x, w, h, { fill: "none", stroke: "#000", strokeOpacity: 0.22, strokeWidth: 0.6 })}
    </>
  );
}

/* ── Heads ───────────────────────────────────────────────────────────────── */

/** A soft white reflection streak, like the polished steel in the photos. */
function Glint({ d, paint, opacity = 0.55 }: { d: string; paint: Paint; opacity?: number }) {
  return <path d={d} fill="#fff" opacity={opacity} filter={paint.soft} />;
}

function Head({ kind, x0, paint }: { kind: HeadKind; x0: number; paint: Paint }) {
  const edge = { stroke: "#6d7174", strokeWidth: 0.6, strokeLinejoin: "round" as const };
  const darkEdge = { stroke: "#0c0d0e", strokeWidth: 0.6, strokeLinejoin: "round" as const };

  switch (kind) {
    case "fork": {
      // flat neck, a shoulder, then four tines with rounded points
      const s = x0 + 66; // where the shoulder is full width
      const t = x0 + 86; // where the slots between tines begin
      const e = x0 + 150; // tine tips
      const half = 19;
      const gap = 4.4;
      const tw = (half * 2 - gap * 3) / 4;
      let d = `M${x0} ${CY - 7.5} L${x0 + 34} ${CY - 7} C${x0 + 50} ${CY - 7} ${x0 + 54} ${CY - half} ${s} ${CY - half}`;
      for (let k = 0; k < 4; k++) {
        const y0 = CY - half + k * (tw + gap);
        d += ` L${e - 6} ${y0} Q${e} ${y0 + tw * 0.35} ${e - 1} ${y0 + tw * 0.75} Q${e - 2} ${y0 + tw} ${e - 7} ${y0 + tw}`;
        if (k < 3) d += ` L${t} ${y0 + tw} Q${t - 3.5} ${y0 + tw + gap / 2} ${t} ${y0 + tw + gap}`;
      }
      d += ` L${s} ${CY + half} C${x0 + 54} ${CY + half} ${x0 + 50} ${CY + 7} ${x0 + 34} ${CY + 7} L${x0} ${CY + 7.5} Z`;
      return (
        <g>
          <path d={d} fill={paint.steel} {...edge} />
          <Glint d={`M${x0 + 6} ${CY - 5} L${x0 + 40} ${CY - 4.5} C${x0 + 52} ${CY - 5} ${x0 + 58} ${CY - 14} ${x0 + 70} ${CY - 15} L${x0 + 72} ${CY - 11} C${x0 + 60} ${CY - 10} ${x0 + 50} ${CY - 2} ${x0 + 38} ${CY - 2} L${x0 + 6} ${CY - 2} Z`} paint={paint} />
        </g>
      );
    }
    case "spoon":
      return (
        <g>
          <path d={`M${x0} ${CY - 8} C${x0 + 20} ${CY - 7.5} ${x0 + 34} ${CY - 6} ${x0 + 52} ${CY - 6.5} C${x0 + 60} ${CY - 7} ${x0 + 64} ${CY - 12} ${x0 + 70} ${CY - 18} L${x0 + 70} ${CY + 18} C${x0 + 64} ${CY + 12} ${x0 + 60} ${CY + 7} ${x0 + 52} ${CY + 6.5} C${x0 + 34} ${CY + 6} ${x0 + 20} ${CY + 7.5} ${x0} ${CY + 8} Z`} fill={paint.steel} {...edge} />
          <path d={`M${x0 + 58} ${CY} C${x0 + 58} ${CY - 22} ${x0 + 88} ${CY - 29} ${x0 + 112} ${CY - 28} C${x0 + 138} ${CY - 27} ${x0 + 152} ${CY - 14} ${x0 + 152} ${CY} C${x0 + 152} ${CY + 14} ${x0 + 138} ${CY + 27} ${x0 + 112} ${CY + 28} C${x0 + 88} ${CY + 29} ${x0 + 58} ${CY + 22} ${x0 + 58} ${CY} Z`} fill={paint.bowl} {...edge} />
          <Glint d={`M${x0 + 80} ${CY - 18} C${x0 + 96} ${CY - 24} ${x0 + 122} ${CY - 24} ${x0 + 134} ${CY - 14} C${x0 + 120} ${CY - 17} ${x0 + 98} ${CY - 15} ${x0 + 82} ${CY - 10} Z`} paint={paint} opacity={0.75} />
          <Glint d={`M${x0 + 104} ${CY + 6} C${x0 + 116} ${CY + 4} ${x0 + 130} ${CY + 8} ${x0 + 136} ${CY + 14} C${x0 + 124} ${CY + 16} ${x0 + 110} ${CY + 14} ${x0 + 104} ${CY + 6} Z`} paint={paint} opacity={0.45} />
          <Glint d={`M${x0 + 4} ${CY - 5.5} L${x0 + 50} ${CY - 4.2} L${x0 + 50} ${CY - 1.8} L${x0 + 4} ${CY - 2.6} Z`} paint={paint} />
        </g>
      );
    case "teaspoon":
      return (
        <g>
          <path d={`M${x0} ${CY - 6} C${x0 + 20} ${CY - 5.5} ${x0 + 34} ${CY - 4.5} ${x0 + 46} ${CY - 5} C${x0 + 52} ${CY - 6} ${x0 + 56} ${CY - 10} ${x0 + 60} ${CY - 13} L${x0 + 60} ${CY + 13} C${x0 + 56} ${CY + 10} ${x0 + 52} ${CY + 6} ${x0 + 46} ${CY + 5} C${x0 + 34} ${CY + 4.5} ${x0 + 20} ${CY + 5.5} ${x0} ${CY + 6} Z`} fill={paint.steel} {...edge} />
          {/* an egg-shaped bowl, narrow by the neck and round at the tip */}
          <path d={`M${x0 + 50} ${CY} C${x0 + 52} ${CY - 13} ${x0 + 78} ${CY - 21} ${x0 + 102} ${CY - 20} C${x0 + 124} ${CY - 19} ${x0 + 134} ${CY - 10} ${x0 + 134} ${CY} C${x0 + 134} ${CY + 10} ${x0 + 124} ${CY + 19} ${x0 + 102} ${CY + 20} C${x0 + 78} ${CY + 21} ${x0 + 52} ${CY + 13} ${x0 + 50} ${CY} Z`} fill={paint.bowl} {...edge} />
          <Glint d={`M${x0 + 70} ${CY - 12} C${x0 + 86} ${CY - 17} ${x0 + 108} ${CY - 17} ${x0 + 120} ${CY - 9} C${x0 + 106} ${CY - 11} ${x0 + 88} ${CY - 10} ${x0 + 72} ${CY - 6} Z`} paint={paint} opacity={0.75} />
          <Glint d={`M${x0 + 4} ${CY - 4} L${x0 + 44} ${CY - 3} L${x0 + 44} ${CY - 1} L${x0 + 4} ${CY - 1.8} Z`} paint={paint} />
        </g>
      );
    case "sugar":
      return (
        <g>
          <path d={`M${x0} ${CY - 6.5} C${x0 + 16} ${CY - 6} ${x0 + 28} ${CY - 6} ${x0 + 40} ${CY - 7.5} L${x0 + 48} ${CY - 12} L${x0 + 48} ${CY + 12} L${x0 + 40} ${CY + 7.5} C${x0 + 28} ${CY + 6} ${x0 + 16} ${CY + 6} ${x0} ${CY + 6.5} Z`} fill={paint.steel} {...edge} />
          <circle cx={x0 + 74} cy={CY} r={29} fill={paint.bowl} {...edge} />
          <circle cx={x0 + 74} cy={CY} r={26.5} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1.2} />
          <Glint d={`M${x0 + 56} ${CY - 14} C${x0 + 66} ${CY - 22} ${x0 + 84} ${CY - 22} ${x0 + 92} ${CY - 14} C${x0 + 82} ${CY - 16} ${x0 + 68} ${CY - 15} ${x0 + 58} ${CY - 9} Z`} paint={paint} opacity={0.8} />
          <Glint d={`M${x0 + 72} ${CY + 8} C${x0 + 80} ${CY + 7} ${x0 + 90} ${CY + 10} ${x0 + 92} ${CY + 16} C${x0 + 84} ${CY + 17} ${x0 + 76} ${CY + 14} ${x0 + 72} ${CY + 8} Z`} paint={paint} opacity={0.45} />
          <Glint d={`M${x0 + 4} ${CY - 4.5} L${x0 + 38} ${CY - 4.5} L${x0 + 38} ${CY - 2} L${x0 + 4} ${CY - 2.2} Z`} paint={paint} />
        </g>
      );
    case "serrated": {
      // gunmetal table knife: straight spine on top, the edge curving up to the tip, fine teeth along the curve
      const tip = x0 + 156;
      const edge = (t: number) => {
        // point on the cutting edge, t = 0 at the tip … 1 back at the bolster
        const x = tip - t * (tip - x0 - 44);
        const y = CY - 6 + Math.sin(Math.min(1, t * 2.2) * (Math.PI / 2)) * 18.5;
        return [x, y] as const;
      };
      let teeth = "";
      for (let k = 1; k <= 34; k++) {
        const [xa, ya] = edge((k - 0.5) / 40);
        const [xb, yb] = edge(k / 40);
        teeth += ` L${xa.toFixed(1)} ${(ya + 1.5).toFixed(1)} L${xb.toFixed(1)} ${yb.toFixed(1)}`;
      }
      const [xe, ye] = edge(1);
      return (
        <g>
          <path d={`M${x0} ${CY - 8} L${x0 + 18} ${CY - 9} C${x0 + 26} ${CY - 12.5} ${x0 + 34} ${CY - 12.5} ${x0 + 44} ${CY - 12.5} L${tip - 22} ${CY - 12.5} C${tip - 8} ${CY - 12.5} ${tip} ${CY - 10} ${tip} ${CY - 6}${teeth} L${xe} ${ye} C${x0 + 32} ${CY + 12.5} ${x0 + 24} ${CY + 11} ${x0 + 18} ${CY + 9} L${x0} ${CY + 8} Z`} fill={paint.blade} {...darkEdge} />
          <Glint d={`M${x0 + 26} ${CY - 9} L${tip - 26} ${CY - 9.5} C${tip - 14} ${CY - 9.5} ${tip - 8} ${CY - 8} ${tip - 6} ${CY - 6} C${tip - 18} ${CY - 6} ${tip - 40} ${CY - 5.5} ${x0 + 26} ${CY - 5} Z`} paint={paint} opacity={0.32} />
        </g>
      );
    }
    case "spreader":
      return (
        <g>
          <path d={`M${x0} ${CY - 8} L${x0 + 18} ${CY - 8.5} C${x0 + 30} ${CY - 11} ${x0 + 40} ${CY - 15} ${x0 + 60} ${CY - 15} L${x0 + 120} ${CY - 15} C${x0 + 146} ${CY - 15} ${x0 + 156} ${CY - 8} ${x0 + 156} ${CY + 1} C${x0 + 156} ${CY + 10} ${x0 + 146} ${CY + 15} ${x0 + 124} ${CY + 14} L${x0 + 60} ${CY + 12} C${x0 + 42} ${CY + 11} ${x0 + 30} ${CY + 9} ${x0 + 18} ${CY + 8.5} L${x0} ${CY + 8} Z`} fill={paint.blade} {...darkEdge} />
          <Glint d={`M${x0 + 30} ${CY - 9} C${x0 + 50} ${CY - 12} ${x0 + 90} ${CY - 12} ${x0 + 126} ${CY - 11} C${x0 + 140} ${CY - 10} ${x0 + 148} ${CY - 6} ${x0 + 150} ${CY - 2} C${x0 + 136} ${CY - 6} ${x0 + 90} ${CY - 7} ${x0 + 30} ${CY - 5} Z`} paint={paint} opacity={0.32} />
        </g>
      );
    case "opener":
      // bottle-shaped flat steel with the opening cut near the end
      return (
        <g>
          <path
            fillRule="evenodd"
            d={`M${x0} ${CY - 8} C${x0 + 16} ${CY - 8} ${x0 + 24} ${CY - 8.5} ${x0 + 32} ${CY - 10} C${x0 + 44} ${CY - 13} ${x0 + 50} ${CY - 21} ${x0 + 64} ${CY - 22} L${x0 + 128} ${CY - 22} C${x0 + 138} ${CY - 22} ${x0 + 146} ${CY - 18} ${x0 + 146} ${CY - 8} L${x0 + 146} ${CY + 8} C${x0 + 146} ${CY + 18} ${x0 + 138} ${CY + 22} ${x0 + 128} ${CY + 22} L${x0 + 64} ${CY + 22} C${x0 + 50} ${CY + 21} ${x0 + 44} ${CY + 13} ${x0 + 32} ${CY + 10} C${x0 + 24} ${CY + 8.5} ${x0 + 16} ${CY + 8} ${x0} ${CY + 8} Z
               M${x0 + 98} ${CY - 13} L${x0 + 126} ${CY - 13} C${x0 + 132} ${CY - 13} ${x0 + 134} ${CY - 10} ${x0 + 134} ${CY - 5} L${x0 + 134} ${CY + 5} C${x0 + 134} ${CY + 10} ${x0 + 132} ${CY + 13} ${x0 + 126} ${CY + 13} L${x0 + 98} ${CY + 13} C${x0 + 94} ${CY + 13} ${x0 + 92} ${CY + 11} ${x0 + 92} ${CY + 7} L${x0 + 92} ${CY + 6} L${x0 + 101} ${CY + 3} L${x0 + 101} ${CY - 3} L${x0 + 92} ${CY - 6} L${x0 + 92} ${CY - 7} C${x0 + 92} ${CY - 11} ${x0 + 94} ${CY - 13} ${x0 + 98} ${CY - 13} Z`}
            fill={paint.steel}
            {...edge}
          />
          <Glint d={`M${x0 + 6} ${CY - 5.5} L${x0 + 30} ${CY - 6.5} C${x0 + 44} ${CY - 9} ${x0 + 54} ${CY - 17} ${x0 + 70} ${CY - 18} L${x0 + 88} ${CY - 18} L${x0 + 86} ${CY - 13} L${x0 + 70} ${CY - 13} C${x0 + 56} ${CY - 12} ${x0 + 44} ${CY - 4} ${x0 + 30} ${CY - 3} L${x0 + 6} ${CY - 2.5} Z`} paint={paint} />
        </g>
      );
  }
}
