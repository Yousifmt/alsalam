"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useSpring } from "framer-motion";
import { useScrollRange } from "@/hooks/use-scroll-range";
import { Award, CalendarCheck, Compass, MessageCircle, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { cn } from "@/lib/utils";
import { HOME_COPY } from "./copy";

const STEP_ICONS: LucideIcon[] = [Compass, MessageCircle, CalendarCheck, Award];

/** Four-step path; the glowing line fills and the steps light up as you scroll. */
export function Journey() {
  const { lang } = useLanguage();
  const t = HOME_COPY[lang].journey;
  const ref = useRef<HTMLDivElement>(null);
  const steps = t.steps.length;

  // (same as offset ["start 70%", "end 55%"])
  const scrollYProgress = useScrollRange(ref, ({ top, height, vh }) => [top - 0.7 * vh, top + height - 0.55 * vh]);
  const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

  const [lit, setLit] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let count = 0;
    for (let i = 0; i < steps; i++) if (v >= (i + 0.3) / steps) count = i + 1;
    setLit(count);
  });

  return (
    <section id="how-it-works" className="relative py-16 md:py-28">
      <div className="container">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        <div ref={ref} className="relative mx-auto mt-10 max-w-5xl md:mt-20">
          {/* track + scroll-linked fill */}
          <div aria-hidden className="absolute bottom-0 top-0 start-[27.5px] w-px bg-white/10 md:start-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-0 top-0 start-[26.5px] w-[3px] origin-top rounded-full bg-gradient-to-b from-brand-amber via-primary to-[#ff5a36] shadow-[0_0_18px_rgba(245,130,31,0.8)] md:start-1/2 md:-ms-px"
          />

          <ol className="space-y-5 md:space-y-14">
            {t.steps.map((step, i) => {
              const active = i < lit;
              const Icon = STEP_ICONS[i % STEP_ICONS.length];
              const second = i % 2 === 1;
              return (
                <li key={step.title} className="relative md:grid md:grid-cols-2 md:gap-24">
                  <div className="absolute start-0 top-0 z-10 md:start-1/2 md:top-1/2 md:-ms-7 md:-translate-y-1/2">
                    <span
                      className={cn(
                        "grid h-14 w-14 place-items-center rounded-full border transition-all duration-500",
                        active
                          ? "border-primary/60 bg-gradient-to-br from-brand-amber to-primary text-[#170b02] shadow-[0_0_30px_-2px_rgba(245,130,31,0.85)]"
                          : "border-white/10 bg-[#0a0c22] text-white/40"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>

                  <div className={cn("ps-20 md:ps-0", second ? "md:col-start-2" : "md:col-start-1 md:text-end")}>
                    <Reveal>
                      <SpotlightCard
                        className={cn(
                          "p-5 transition-shadow duration-500 md:p-7",
                          active && "shadow-[inset_0_0_0_1px_rgba(245,130,31,0.3),0_30px_60px_-36px_rgba(0,0,0,0.8)]"
                        )}
                      >
                        <span className="font-display text-sm font-semibold tabular-nums text-primary">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-semibold text-white md:text-2xl">{step.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
                      </SpotlightCard>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
