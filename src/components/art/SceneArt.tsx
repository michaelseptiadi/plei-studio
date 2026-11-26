import { BRAND, seeded } from "@/lib/brand";
import type { ArtSpec, BrandColor, UtensilArt } from "@/lib/types";
import { collectionUtensils } from "@/data/products";
import { INK, LooseBead, Utensil, stroke } from "./Utensil";

/*
 * Placeholder "photography" — on-brand illustrations that stand in for real
 * photos until they're supplied. Each scene is drawn on a 400×500 (4:5) canvas
 * and uses `slice` so it can fill 1:1, 4:5 or 3:4 frames. Pass `wide` for the
 * 16:10 flat-lay used in banners.
 */

const OFFWHITE = "#FFFDF9";
const SPARKLE = "M10 0C10.8 6.5 13.5 9.2 20 10 13.5 10.8 10.8 13.5 10 20 9.2 13.5 6.5 10.8 0 10 6.5 9.2 9.2 6.5 10 0Z";

function at(x: number, y: number, rot: number, scale: number) {
  return `translate(${x} ${y}) rotate(${rot}) scale(${scale}) translate(-50 -195)`;
}

function Sparkle({ x, y, s = 1, fill = "none" }: { x: number; y: number; s?: number; fill?: string }) {
  return <path d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} {...stroke} />;
}

function Gingham({ color, size = 40, w = 400, h = 500 }: { color: BrandColor; size?: number; w?: number; h?: number }) {
  const c = BRAND[color];
  return (
    <g>
      <rect width={w} height={h} fill={OFFWHITE} />
      <g fill={c} opacity={0.5}>
        {Array.from({ length: Math.ceil(w / size) }, (_, i) =>
          i % 2 === 0 ? <rect key={i} x={i * size} y={0} width={size} height={h} /> : null,
        )}
      </g>
      <g fill={c} opacity={0.5}>
        {Array.from({ length: Math.ceil(h / size) }, (_, i) =>
          i % 2 === 0 ? <rect key={i} x={0} y={i * size} width={w} height={size} /> : null,
        )}
      </g>
    </g>
  );
}

function Plate({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x + 6} cy={y + 8} r={r} fill={INK} opacity={0.1} />
      <circle cx={x} cy={y} r={r} fill="#fff" {...stroke} />
      <circle cx={x} cy={y} r={r * 0.74} fill="none" {...stroke} opacity={0.3} />
    </g>
  );
}

function pickUtensils(art: ArtSpec, count: number): UtensilArt[] {
  const given = art.utensils ?? [];
  const rest = collectionUtensils.filter((u) => !given.some((g) => g.seed === u.seed));
  return [...given, ...rest].slice(0, count);
}

/* ───────────────────────────── scenes ───────────────────────────── */

function ProductScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const [u] = pickUtensils(art, 1);
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      <Sparkle x={318} y={92} s={1.3} />
      <Sparkle x={62} y={392} s={0.9} />
      <circle cx={340} cy={402} r={4} fill={INK} />
      <Utensil art={u} transform={at(214, 263, -16, 1.02)} silhouette />
      <Utensil art={u} transform={at(200, 250, -16, 1.02)} />
    </>
  );
}

function CloseupScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const [u] = pickUtensils(art, 1);
  const c = u.beads.map((b) => BRAND[b]);
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      <Utensil art={u} transform={`translate(222 262) rotate(-30) scale(2.45) translate(-50 -268)`} silhouette />
      <Utensil art={u} transform={`translate(205 250) rotate(-30) scale(2.45) translate(-50 -268)`} />
      <LooseBead x={70} y={430} r={15} color={c[0]} />
      <LooseBead x={112} y={462} r={10} color={c[1]} dot />
      <LooseBead x={338} y={66} r={13} color={c[2] ?? c[0]} />
      <LooseBead x={44} y={92} r={9} color={c[3] ?? c[1]} />
    </>
  );
}

function MugScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const us = pickUtensils(art, 3);
  const xs = [166, 203, 238];
  const angles = [-15, 3, 15];
  const stripe = bg === BRAND.turquoise ? BRAND.blush : BRAND.turquoise;
  const left = (y: number) => 118 + 6 * ((y - 240) / 160) + 1.5;
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      <rect y={392} width={400} height={108} fill={OFFWHITE} />
      <path d="M0 392H400" fill="none" {...stroke} />
      <Sparkle x={64} y={80} s={1.2} />
      <Sparkle x={330} y={150} s={0.8} />
      <ellipse cx={208} cy={433} rx={104} ry={11} fill={INK} opacity={0.12} />
      <ellipse cx={200} cy={240} rx={82} ry={13} fill={INK} opacity={0.88} />
      {us.map((u, i) => (
        <Utensil key={i} art={u} transform={`translate(${xs[i]} 300) rotate(${180 + angles[i]}) scale(0.85) translate(-50 -150)`} />
      ))}
      {/* handle */}
      <path d="M279 276C342 272 346 374 276 378" fill="none" stroke={INK} strokeWidth={21} strokeLinecap="round" />
      <path d="M279 276C342 272 346 374 276 378" fill="none" stroke={OFFWHITE} strokeWidth={14} strokeLinecap="round" />
      {/* body */}
      <path d="M118 240H282L276 400Q274 430 246 430H154Q126 430 124 400Z" fill={OFFWHITE} />
      {[268, 310, 352].map((y) => (
        <rect key={y} x={left(y + 18)} y={y} width={400 - 2 * left(y + 18)} height={18} fill={stripe} />
      ))}
      <path d="M118 240H282L276 400Q274 430 246 430H154Q126 430 124 400Z" fill="none" {...stroke} />
      <path d="M118 240Q200 262 282 240" fill="none" {...stroke} />
    </>
  );
}

function DessertScene({ art, bg }: { art: ArtSpec; bg: BrandColor }) {
  const [u] = pickUtensils(art, 1);
  return (
    <>
      <Gingham color={bg} />
      <Plate x={200} y={240} r={152} />
      <circle cx={200} cy={240} r={136} fill="none" stroke={BRAND[bg === "blush" ? "turquoise" : "blush"]} strokeWidth={2.5} strokeDasharray="1 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {/* cake slice */}
      <path d="M112 176L232 148L164 268Z" fill={BRAND.butter} {...stroke} />
      <path d="M116 176L228 150" fill="none" stroke={BRAND.blush} strokeWidth={13} strokeLinecap="round" />
      <path d="M116 176L228 150" fill="none" {...stroke} />
      <path d="M140 205L205 190" fill="none" stroke={BRAND.blush} strokeWidth={6} strokeLinecap="round" />
      <circle cx={176} cy={154} r={12} fill={BRAND.blush} {...stroke} />
      <path d="M176 142C178 134 184 130 190 130" fill="none" stroke={BRAND.leaf} strokeWidth={3} strokeLinecap="round" />
      {[
        [252, 186],
        [262, 204],
        [128, 290],
        [240, 280],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.5} fill={BRAND.butter} {...stroke} />
      ))}
      <Utensil art={u} transform={at(232, 340, 38, 0.8)} silhouette />
      <Utensil art={u} transform={at(220, 330, 38, 0.8)} />
    </>
  );
}

function FlatlayScene({ art, bg, wide }: { art: ArtSpec; bg: string; wide: boolean }) {
  const w = wide ? 800 : 400;
  const count = wide ? 6 : 4;
  const us = pickUtensils(art, count);
  // put the featured piece in the middle
  const ordered = [...us.slice(1, Math.ceil(count / 2)), us[0], ...us.slice(Math.ceil(count / 2))];
  const rand = seeded(art.seed ?? 7);
  const scale = wide ? 0.95 : 0.78;
  const gap = w / (count + 0.4);
  return (
    <>
      <rect width={w} height={500} fill={bg} />
      <Sparkle x={wide ? 720 : 340} y={46} s={1.1} />
      <Sparkle x={wide ? 40 : 26} y={440} s={0.9} />
      {ordered.map((u, i) => {
        const x = gap * (i + 0.7);
        const flip = i % 2 === 1 ? 180 : 0;
        const rot = flip + (rand() - 0.5) * 10;
        return (
          <g key={i}>
            <Utensil art={u} transform={at(x + 9, 259, rot, scale)} silhouette />
            <Utensil art={u} transform={at(x, 250, rot, scale)} />
          </g>
        );
      })}
    </>
  );
}

function TableScene({ art, bg }: { art: ArtSpec; bg: BrandColor }) {
  const us = pickUtensils(art, 4);
  return (
    <>
      <Gingham color={bg} size={44} />
      {/* plate A — toast & jam */}
      <Plate x={128} y={146} r={80} />
      <rect x={96} y={112} width={64} height={62} rx={16} fill={BRAND.butter} {...stroke} />
      <path d="M128 157c-9-6-13-11-11-16s8-5 11 0c3-5 9-5 11 0s-2 10-11 16Z" fill={BRAND.blush} {...stroke} />
      {/* plate B — cookies */}
      <Plate x={268} y={352} r={80} />
      {[
        [248, 336],
        [290, 368],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={24} fill={BRAND.butter} {...stroke} />
          <circle cx={x - 7} cy={y - 6} r={3} fill={INK} />
          <circle cx={x + 8} cy={y + 2} r={3} fill={INK} />
          <circle cx={x - 2} cy={y + 10} r={2.5} fill={INK} />
        </g>
      ))}
      {/* cup */}
      <circle cx={318} cy={124} r={48} fill="#fff" {...stroke} />
      <rect x={346} y={116} width={30} height={16} rx={8} fill={BRAND.paper} {...stroke} />
      <circle cx={318} cy={124} r={33} fill={BRAND.paper} {...stroke} />
      <circle cx={318} cy={124} r={24} fill={INK} opacity={0.85} />
      {/* flowers */}
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={84} cy={378} rx={11} ry={20} transform={`rotate(${a} 84 400)`} fill={BRAND.blush} {...stroke} />
      ))}
      <circle cx={84} cy={400} r={9} fill={BRAND.butter} {...stroke} />
      {/* cutlery */}
      <Utensil art={us[0]} transform={at(226, 170, 8, 0.52)} />
      {us[1] && <Utensil art={us[1]} transform={at(170, 368, -6, 0.52)} />}
      {us[2] && <Utensil art={us[2]} transform={at(366, 356, 10, 0.52)} />}
      {us[3] && <Utensil art={us[3]} transform={at(40, 170, -8, 0.5)} />}
    </>
  );
}

function GiftScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const [u] = pickUtensils(art, 1);
  const wrap = bg === BRAND.turquoise ? BRAND.butter : BRAND.turquoise;
  const ribbon = BRAND.blush === bg ? BRAND.paper : BRAND.blush;
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      <Sparkle x={52} y={60} s={1.2} />
      <Sparkle x={330} y={430} s={1} />
      <g transform="rotate(-7 200 260)">
        <rect x={97} y={168} width={230} height={210} rx={6} fill={INK} opacity={0.12} />
        <rect x={85} y={155} width={230} height={210} rx={6} fill={wrap} {...stroke} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={98 + i * 25} y={157} width={7} height={206} fill={BRAND.paper} opacity={0.55} />
        ))}
        <Utensil art={u} transform={at(214, 262, 30, 0.78)} />
        <rect x={188} y={155} width={24} height={210} fill={ribbon} {...stroke} />
        <rect x={85} y={248} width={230} height={24} fill={ribbon} {...stroke} />
        <ellipse cx={174} cy={146} rx={28} ry={15} transform="rotate(-22 174 146)" fill={ribbon} {...stroke} />
        <ellipse cx={226} cy={146} rx={28} ry={15} transform="rotate(22 226 146)" fill={ribbon} {...stroke} />
        <circle cx={200} cy={154} r={10} fill={ribbon} {...stroke} />
        <path d="M200 160C230 190 280 170 300 210" fill="none" {...stroke} />
        <g transform="rotate(14 318 228)">
          <rect x={290} y={208} width={62} height={40} rx={5} fill={BRAND.paper} {...stroke} />
          <circle cx={302} cy={228} r={4} fill="none" {...stroke} />
          <path d="M314 228c3-4 6-4 8 0s5 4 8 0 6-4 8 0" fill="none" {...stroke} />
        </g>
      </g>
    </>
  );
}

function BeadsScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const rand = seeded(art.seed ?? 3);
  const tray = bg === BRAND.butter ? BRAND.sage : BRAND.butter;
  const palette = [BRAND.turquoise, BRAND.blush, BRAND.butter, BRAND.leaf, "dot", BRAND.sage, BRAND.oat, BRAND.turquoise];
  const cw = 63;
  const ch = 68;
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      <rect x={55} y={97} width={310} height={330} rx={22} fill={INK} opacity={0.12} />
      <rect x={45} y={85} width={310} height={330} rx={22} fill={tray} {...stroke} />
      {Array.from({ length: 16 }, (_, i) => {
        const cx = 62 + (i % 4) * (cw + 8);
        const cy = 102 + Math.floor(i / 4) * (ch + 8);
        const col = palette[(i + Math.floor(i / 4)) % palette.length];
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={cw} height={ch} rx={10} fill={OFFWHITE} {...stroke} />
            {Array.from({ length: 5 }, (_, j) => (
              <LooseBead
                key={j}
                x={cx + 14 + rand() * (cw - 28)}
                y={cy + 14 + rand() * (ch - 28)}
                r={7 + rand() * 3}
                color={col === "dot" ? BRAND.paper : col}
                dot={col === "dot"}
              />
            ))}
          </g>
        );
      })}
      <LooseBead x={80} y={460} r={12} color={BRAND.blush} />
      <LooseBead x={330} y={456} r={9} color={BRAND.turquoise} />
      <Sparkle x={340} y={36} s={1.1} />
    </>
  );
}

function WorkshopScene({ art, bg }: { art: ArtSpec; bg: string }) {
  const [u] = pickUtensils(art, 1);
  const c = u.beads.map((b) => BRAND[b]);
  return (
    <>
      <rect width={400} height={500} fill={bg} />
      {/* paper sheet */}
      <g transform="rotate(-8 140 190)">
        <rect x={36} y={60} width={210} height={270} rx={3} fill="#fff" {...stroke} />
        {[110, 140, 170, 200].map((y) => (
          <path key={y} d={`M62 ${y}H${y === 200 ? 150 : 220}`} fill="none" {...stroke} opacity={0.25} />
        ))}
        <path d="M64 80c10-8 22-8 30 0s20 8 30 0" fill="none" stroke={BRAND.turquoise} strokeWidth={3} strokeLinecap="round" />
      </g>
      {/* mini bead tray */}
      <rect x={258} y={40} width={124} height={88} rx={12} fill={BRAND.sage} {...stroke} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 268 + (i % 3) * 37;
        const y = 50 + Math.floor(i / 3) * 37;
        return (
          <g key={i}>
            <rect x={x} y={y} width={30} height={30} rx={6} fill={OFFWHITE} {...stroke} />
            <LooseBead x={x + 11} y={y + 12} r={6} color={c[i % c.length]} />
            <LooseBead x={x + 19} y={y + 19} r={5} color={c[(i + 1) % c.length]} />
          </g>
        );
      })}
      {/* piece in progress */}
      <Utensil art={u} transform={at(212, 312, -62, 0.86)} silhouette beadLimit={4} />
      <Utensil art={u} transform={at(200, 300, -62, 0.86)} beadLimit={4} />
      <path d="M326 236C350 230 360 250 346 262S320 290 352 300" fill="none" {...stroke} />
      {/* scattered beads */}
      <LooseBead x={300} y={370} r={9} color={c[0]} />
      <LooseBead x={250} y={420} r={8} color={c[1]} dot />
      <LooseBead x={340} y={330} r={7} color={c[2] ?? c[0]} />
      {/* scissors */}
      <g transform="rotate(-20 96 430)">
        <circle cx={70} cy={440} r={15} fill={BRAND.blush} {...stroke} />
        <circle cx={104} cy={452} r={15} fill={BRAND.blush} {...stroke} />
        <circle cx={70} cy={440} r={7} fill={bg} {...stroke} />
        <circle cx={104} cy={452} r={7} fill={bg} {...stroke} />
        <path d="M82 432L160 392L92 444Z" fill={OFFWHITE} {...stroke} />
        <path d="M100 440L168 408L112 446Z" fill={OFFWHITE} {...stroke} />
      </g>
    </>
  );
}

/* ───────────────────────────── export ───────────────────────────── */

export function SceneArt({ art, wide = false, className }: { art: ArtSpec; wide?: boolean; className?: string }) {
  const bgKey: BrandColor = art.bg ?? "oat";
  const bg = BRAND[bgKey];
  const isWide = wide && art.scene === "flatlay";
  let scene: React.ReactNode;
  switch (art.scene) {
    case "product":
      scene = <ProductScene art={art} bg={bg} />;
      break;
    case "closeup":
      scene = <CloseupScene art={art} bg={bg} />;
      break;
    case "mug":
      scene = <MugScene art={art} bg={bg} />;
      break;
    case "plate":
      scene = <DessertScene art={art} bg={bgKey} />;
      break;
    case "flatlay":
      scene = <FlatlayScene art={art} bg={bg} wide={isWide} />;
      break;
    case "table":
      scene = <TableScene art={art} bg={bgKey} />;
      break;
    case "gift":
      scene = <GiftScene art={art} bg={bg} />;
      break;
    case "beads":
      scene = <BeadsScene art={art} bg={bg} />;
      break;
    case "workshop":
      scene = <WorkshopScene art={art} bg={bg} />;
      break;
  }
  return (
    <svg
      viewBox={`0 0 ${isWide ? 800 : 400} 500`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {scene}
    </svg>
  );
}
