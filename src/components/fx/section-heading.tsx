import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/** Inline style for the staggered `.hero-in` entrance animation. */
export const enterDelay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Eyebrow({
  children,
  className,
  live = false,
}: {
  children: ReactNode;
  className?: string;
  /** Pulsing dot, for "registration open" style labels */
  live?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary",
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_rgba(245,130,31,0.7)]" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className="mt-5 pb-[0.08em] text-balance font-display text-3xl font-semibold tracking-tight text-gradient-silver sm:text-4xl md:text-5xl md:leading-[1.08]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p className="mt-5 text-balance text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
