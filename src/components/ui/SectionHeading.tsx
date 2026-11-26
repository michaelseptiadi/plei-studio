import { cn } from "@/lib/brand";
import { Doodle } from "@/components/brand/Doodles";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  /** Heading level — use "h1" for page heroes. */
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg" | "xl";
  className?: string;
  id?: string;
};

const SIZE = {
  md: "text-[2.4rem] sm:text-5xl",
  lg: "text-[2.8rem] sm:text-6xl lg:text-[4.25rem]",
  xl: "text-[3.4rem] sm:text-7xl lg:text-[5.5rem]",
};

/** Eyebrow + editorial title (AC Real Adult) + optional intro (Lekton). */
export function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", size = "lg", className, id }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)} data-reveal suppressHydrationWarning>
      {eyebrow && (
        <p className={cn("eyebrow mb-4 flex items-center gap-2", align === "center" && "justify-center")}>
          <Doodle name="sparkle" className="h-3.5 w-3.5 text-ink" fill="var(--color-turquoise)" strokeWidth={6} />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("font-heading leading-[1.02] tracking-tight", SIZE[size])}>
        {title}
      </Tag>
      {intro && <div className={cn("mt-8 max-w-xl text-[1.05rem] leading-relaxed", align === "center" && "mx-auto")}>{intro}</div>}
    </div>
  );
}
