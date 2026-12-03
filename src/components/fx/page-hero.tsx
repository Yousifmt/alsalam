import type { ReactNode } from "react";
import { Aurora } from "@/components/fx/aurora";
import { Eyebrow, enterDelay } from "@/components/fx/section-heading";
import { cn } from "@/lib/utils";

/** Top banner for inner pages (courses, contact). */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44", className)}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <Aurora soft />
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container text-center">
        {eyebrow && (
          <div className="hero-in">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        )}
        <h1
          className="hero-in mx-auto mt-6 max-w-4xl text-balance pb-[0.08em] font-display text-4xl font-semibold tracking-tight text-gradient-silver sm:text-5xl md:text-6xl md:leading-[1.05]"
          style={enterDelay(100)}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="hero-in mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg"
            style={enterDelay(200)}
          >
            {subtitle}
          </p>
        )}
        {children && (
          <div className="hero-in mt-10" style={enterDelay(300)}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
