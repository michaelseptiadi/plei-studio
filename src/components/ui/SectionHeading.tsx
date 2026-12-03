import { Sparkle } from "@/components/brand/Sparkle";
import { cn } from "@/lib/brand";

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
  md: "text-[1.9rem] sm:text-[2.4rem]",
  lg: "text-[2.25rem] sm:text-[3rem] lg:text-[3.2rem]",
  xl: "text-[2.7rem] sm:text-[3.6rem] lg:text-[4.4rem]",
};

/** Eyebrow + title (heading font) + optional intro (body font). */
export function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", size = "lg", className, id }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)} data-reveal suppressHydrationWarning>
      {eyebrow && (
        <p className={cn("eyebrow mb-4 flex items-center gap-2", align === "center" && "justify-center")}>
          <Sparkle className="h-3.5 w-3.5" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("font-heading leading-[1.15]", SIZE[size])}>
        {title}
      </Tag>
      {intro && <div className={cn("mt-6 max-w-xl text-[1.05rem] leading-relaxed", align === "center" && "mx-auto")}>{intro}</div>}
    </div>
  );
}
