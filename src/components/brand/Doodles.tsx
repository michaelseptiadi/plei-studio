import { cn } from "@/lib/brand";

/*
 * Hand-drawn doodles — thin marker strokes in the spirit of the brand's
 * handwriting. All paths use pathLength="1" so they can "draw" themselves in
 * (classes: .draw-on-load, or .reveal-draw inside a [data-reveal] element).
 */

export type DoodleName =
  | "arrow"
  | "arrow-down"
  | "star"
  | "sparkle"
  | "squiggle"
  | "heart"
  | "flower"
  | "circle"
  | "check"
  | "smile"
  | "swirl"
  | "spoon";

type DoodleProps = {
  name: DoodleName;
  className?: string;
  strokeWidth?: number;
  /** Filled shapes (stars, hearts, sparkles) can take a fill colour. */
  fill?: string;
  style?: React.CSSProperties;
  /** Stretch to fill the box (e.g. scribbled circles around words). */
  stretch?: boolean;
};

const VIEWBOX: Record<DoodleName, string> = {
  arrow: "0 0 120 64",
  "arrow-down": "0 0 64 120",
  star: "0 0 100 100",
  sparkle: "0 0 100 100",
  squiggle: "0 0 180 24",
  heart: "0 0 100 100",
  flower: "0 0 100 100",
  circle: "0 0 220 80",
  check: "0 0 50 44",
  smile: "0 0 100 100",
  swirl: "0 0 110 60",
  spoon: "0 0 40 120",
};

function paths(name: DoodleName, fill: string) {
  const p = { pathLength: 1, fill: "none" } as const;
  switch (name) {
    case "arrow":
      return (
        <>
          <path {...p} d="M4 40C18 12 50 4 62 26c8 15-8 26-16 14-9-13 16-28 40-10 9 7 17 16 26 26" />
          <path {...p} d="M100 46l17 12-21 2" />
        </>
      );
    case "arrow-down":
      return (
        <>
          <path {...p} d="M26 4C6 22 10 48 30 52c16 3 18-16 4-16-15 0-16 30-2 78" />
          <path {...p} d="M18 98l14 18 14-20" />
        </>
      );
    case "star":
      return <path {...p} fill={fill} d="M50 6l11.5 31.5L95 38 68 58.5 78.5 92 50 72 21.5 92 32 58.5 5 38l33.5-.5Z" />;
    case "sparkle":
      return <path {...p} fill={fill} d="M50 4c3 32 14 43 46 46-32 3-43 14-46 46-3-32-14-43-46-46 32-3 43-14 46-46Z" />;
    case "squiggle":
      return <path {...p} d="M3 14C18 3 30 22 45 12s27-11 42 0 27 10 43-1 27-8 47 1" />;
    case "heart":
      return <path {...p} fill={fill} d="M50 88C20 66 6 46 14 28s36-16 36 4c0-20 28-22 36-4s-6 38-36 60Z" />;
    case "flower":
      return (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} {...p} fill={fill} cx="50" cy="27" rx="13" ry="21" transform={`rotate(${a} 50 50)`} />
          ))}
          <circle {...p} cx="50" cy="50" r="10" fill="currentColor" />
        </>
      );
    case "circle":
      return <path {...p} d="M30 18C70 2 168 2 204 24c22 14 2 40-80 46C52 75 6 62 8 40 10 20 64 8 132 10" />;
    case "check":
      return <path {...p} d="M4 24l14 14L46 4" />;
    case "smile":
      return (
        <>
          <path {...p} fill={fill} d="M50 6c26 0 44 18 44 44S76 94 50 94 6 76 6 50 24 6 50 6Z" />
          <path {...p} d="M36 38v6M64 38v6" />
          <path {...p} d="M30 60c10 14 30 14 40 0" />
        </>
      );
    case "swirl":
      return <path {...p} d="M4 40c20 2 28-28 44-26 16 2 8 30-6 24-14-6 10-30 30-18s18 30 34 20" />;
    case "spoon":
      return (
        <>
          <path {...p} d="M20 4c12 0 16 14 16 24s-8 18-16 18S4 38 4 28 8 4 20 4Z" />
          <path {...p} d="M20 46v70" />
        </>
      );
  }
}

export function Doodle({ name, className, strokeWidth = 2.2, fill = "none", style, stretch }: DoodleProps) {
  return (
    <svg
      viewBox={VIEWBOX[name]}
      preserveAspectRatio={stretch ? "none" : undefined}
      className={cn("overflow-visible", className)}
      style={style}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths(name, fill)}
    </svg>
  );
}
