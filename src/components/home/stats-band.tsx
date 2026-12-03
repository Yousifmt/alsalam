"use client";

import { CalendarDays, Globe2, Layers, Users, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/fx/counter";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { cn } from "@/lib/utils";
import { HOME_COPY } from "./copy";

const ICONS: LucideIcon[] = [Layers, CalendarDays, Users, Globe2];

// Hairlines between cells: a 2×2 grid on phones, one row from md up
const DIVIDERS = [
  "border-b border-e md:border-b-0",
  "border-b md:border-b-0 md:border-e",
  "border-e",
  "",
];

/** Key numbers right under the hero: they count up on arrival and glow under the cursor or finger. */
export function StatsBand() {
  const { lang } = useLanguage();
  const stats = HOME_COPY[lang].stats;

  return (
    <section aria-label={lang === "ar" ? "أرقام سريعة" : "At a glance"} className="relative py-6 md:py-10">
      <div className="container">
        <Reveal>
          <SpotlightCard className="grid grid-cols-2 overflow-hidden rounded-[28px] md:grid-cols-4">
            {stats.map((s, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div
                  key={s.label}
                  className={cn(
                    "group relative flex flex-col items-center px-3 py-7 text-center transition-colors duration-500 hover:bg-white/[0.03] md:py-10",
                    "border-white/[0.07]",
                    DIVIDERS[i]
                  )}
                >
                  <Icon className="h-5 w-5 text-primary/80 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110" />
                  <div className="-mb-[0.25em] mt-3 pb-[0.35em] font-display text-4xl font-semibold leading-[1.15] tracking-tight text-gradient-brand md:text-5xl">
                    {s.text ?? <Counter to={s.value ?? 0} suffix={s.suffix} />}
                  </div>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-white/55 md:text-[13px]">
                    <bdi>{s.label}</bdi>
                  </p>
                </div>
              );
            })}
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
