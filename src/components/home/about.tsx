"use client";

import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/fx/section-heading";
import { ScrollRevealText } from "@/components/fx/scroll-reveal-text";
import { cn } from "@/lib/utils";
import { HOME_COPY } from "./copy";

export function About() {
  const { lang, isArabic } = useLanguage();
  const t = HOME_COPY[lang].about;

  return (
    <section id="about" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <Eyebrow>{t.eyebrow}</Eyebrow>
          </Reveal>
          <ScrollRevealText
            text={t.statement}
            className={cn(
              "mt-7 text-balance font-display font-medium text-white",
              isArabic
                ? "text-[1.6rem] leading-[1.7] sm:text-3xl md:text-[2.6rem] md:leading-[1.6]"
                : "text-[1.7rem] leading-[1.3] sm:text-4xl md:text-[3.1rem] md:leading-[1.18]"
            )}
          />
        </div>
      </div>
    </section>
  );
}
