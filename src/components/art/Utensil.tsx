import { BRAND, seeded } from "@/lib/brand";
import type { BrandColor, UtensilArt } from "@/lib/types";

/*
 * Illustrated beaded cutlery — drawn in a flat, ink-outlined sticker style.
 * Local coordinate space: 100 × ~390, centered on x = 50, head at the top.
 *   head: y 10–172 · beaded handle: y 174–370 · end cap: ~y 380
 */

export const INK = BRAND.ink;
export const METAL = "#E9E6E2"; // neutral steel tone for illustration only
export const SHINE = "#FFFFFF";

export const stroke = {
  stroke: INK,
  strokeWidth: 2,
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

type BeadShape = "round" | "disc" | "tube" | "dot" | "eye" | "heart";
type Bead = { shape: BeadShape; color: string; y: number; h: number };

const HANDLE_TOP = 174;
const HANDLE_LEN = 196;

export function makeBeads(colors: BrandColor[], seed: number, length = HANDLE_LEN): Bead[] {
  const rand = seeded(seed * 9301 + 49297);
  const shapes: BeadShape[] = ["round", "disc", "tube", "dot", "round", "disc", "eye", "heart", "round"];
  const beads: Bead[] = [];
  let y = 0;
  let last = "";
  while (y < length) {
    const shape = shapes[Math.floor(rand() * shapes.length)];
    let ci = Math.floor(rand() * colors.length);
    if (BRAND[colors[ci]] === last) ci = (ci + 1) % colors.length;
    const color = BRAND[colors[ci]];
    last = color;
    const h =
      shape === "disc" ? 11 + rand() * 4 : shape === "tube" ? 30 + rand() * 8 : shape === "heart" ? 26 : 22 + rand() * 8;
    if (y + h > length + 3) break;
    beads.push({ shape, color, y, h });
    y += h + 1.5;
  }
  return beads;
}

function BeadShapeEl({ bead, top, silhouette }: { bead: Bead; top: number; silhouette?: boolean }) {
  const cy = top + bead.y + bead.h / 2;
  const fill = silhouette ? INK : bead.color;
  const s = silhouette ? {} : stroke;
  const r = bead.h / 2;
  let shape: React.ReactNode;
  switch (bead.shape) {
    case "disc":
      shape = <ellipse cx={50} cy={cy} rx={19} ry={r} fill={fill} {...s} />;
      break;
    case "tube":
      shape = <rect x={38} y={cy - r} width={24} height={bead.h} rx={7} fill={fill} {...s} />;
      break;
    case "heart": {
      const k = bead.h / 26;
      shape = (
        <path
          transform={`translate(50 ${cy}) scale(${k}) translate(-14 -13)`}
          d="M14 25C5 19 0 13 1.5 7.5 3 2 10 1 14 7c4-6 11-5 12.5.5C28 13 23 19 14 25Z"
          fill={fill}
          {...s}
        />
      );
      break;
    }
    default:
      shape = <ellipse cx={50} cy={cy} rx={r * 1.08} ry={r} fill={bead.shape === "dot" && !silhouette ? BRAND.paper : fill} {...s} />;
  }
  if (silhouette) return shape;
  return (
    <g>
      {shape}
      {bead.shape === "dot" && (
        <g fill={INK}>
          <circle cx={45} cy={cy - r * 0.35} r={2.4} />
          <circle cx={56} cy={cy + r * 0.1} r={2.8} />
          <circle cx={47} cy={cy + r * 0.5} r={1.8} />
        </g>
      )}
      {bead.shape === "eye" && <ellipse cx={50} cy={cy} rx={r * 0.42} ry={r * 0.42} fill={BRAND.paper} {...stroke} />}
      {bead.shape !== "heart" && bead.shape !== "disc" && (
        <ellipse cx={44} cy={cy - r * 0.45} rx={3.2} ry={2} fill={SHINE} opacity={0.75} />
      )}
    </g>
  );
}

const SPOON_NECK = "M44 116C46.5 135 46 152 45 172H55C54 152 53.5 135 56 116Z";
const TEASPOON_NECK = "M45 120C47 138 46.5 154 45.5 172H54.5C53.5 154 53 138 55 120Z";
const FORK_HEAD =
  "M24 14Q24 10 28 10Q32 10 32 14L32 56Q32 60 35.3 60Q38.7 60 38.7 56L38.7 14Q38.7 10 42.7 10Q46.7 10 46.7 14L46.7 56Q46.7 60 50 60Q53.3 60 53.3 56L53.3 14Q53.3 10 57.3 10Q61.3 10 61.3 14L61.3 56Q61.3 60 64.7 60Q68 60 68 56L68 14Q68 10 72 10Q76 10 76 14L76 66C76 96 64 106 55 112L55 172L45 172L45 112C36 106 24 96 24 66Z";

export function Utensil({
  art,
  transform,
  silhouette = false,
  beadLimit,
}: {
  art: UtensilArt;
  transform?: string;
  /** Render as a flat shadow shape. */
  silhouette?: boolean;
  /** Only draw the first N beads (for "work in progress" scenes). */
  beadLimit?: number;
}) {
  const beads = makeBeads(art.beads, art.seed);
  const shown = beadLimit !== undefined ? beads.slice(0, beadLimit) : beads;
  const fill = silhouette ? INK : METAL;
  const s = silhouette ? {} : stroke;
  const last = shown[shown.length - 1];
  const rodEnd = beadLimit !== undefined ? HANDLE_TOP + HANDLE_LEN : HANDLE_TOP + (last ? last.y + last.h : 0);
  const capY = rodEnd + 8;

  return (
    <g transform={transform} opacity={silhouette ? 0.13 : 1}>
      {/* rod through the beads */}
      <rect x={47.5} y={168} width={5} height={rodEnd - 168 + 2} fill={fill} {...s} />
      {/* head */}
      {art.type === "fork" ? (
        <path d={FORK_HEAD} fill={fill} {...s} />
      ) : art.type === "teaspoon" ? (
        <>
          <path d={TEASPOON_NECK} fill={fill} {...s} />
          <ellipse cx={50} cy={82} rx={25} ry={42} fill={fill} {...s} />
          {!silhouette && <path d="M38 62C39.5 52 45 46 51 45" fill="none" stroke={SHINE} strokeWidth={3} strokeLinecap="round" />}
        </>
      ) : (
        <>
          <path d={SPOON_NECK} fill={fill} {...s} />
          <ellipse cx={50} cy={64} rx={33} ry={56} fill={fill} {...s} />
          {!silhouette && <path d="M33 44C35 28 44 19 54 18" fill="none" stroke={SHINE} strokeWidth={3.5} strokeLinecap="round" />}
        </>
      )}
      {art.type === "fork" && !silhouette && (
        <path d="M33 74C35 88 40 96 44 99" fill="none" stroke={SHINE} strokeWidth={3} strokeLinecap="round" />
      )}
      {/* beads */}
      {shown.map((b, i) => (
        <BeadShapeEl key={i} bead={b} top={HANDLE_TOP} silhouette={silhouette} />
      ))}
      {/* end cap */}
      {beadLimit === undefined && <circle cx={50} cy={capY} r={9} fill={fill} {...s} />}
    </g>
  );
}

/** Loose single bead for scattering around scenes. */
export function LooseBead({ x, y, r, color, dot }: { x: number; y: number; r: number; color: string; dot?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={dot ? BRAND.paper : color} {...stroke} />
      {dot ? (
        <g fill={INK}>
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.18} />
          <circle cx={x + r * 0.35} cy={y + r * 0.15} r={r * 0.22} />
        </g>
      ) : (
        <circle cx={x} cy={y} r={r * 0.28} fill={BRAND.paper} {...stroke} />
      )}
    </g>
  );
}
