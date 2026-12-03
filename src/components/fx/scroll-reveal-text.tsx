"use client";

import { useRef } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useScrollRange } from "@/hooks/use-scroll-range";
import { cn } from "@/lib/utils";

/** A paragraph whose words light up one by one as you scroll through it. */
export function ScrollRevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // Fully lit by the time the paragraph's top reaches mid-screen: a short scroll, not a long one
  // (same as offset ["start 0.9", "start 0.5"])
  const scrollYProgress = useScrollRange(ref, ({ top, vh }) => [top - 0.9 * vh, top - 0.5 * vh]);
  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("relative", className)}>
      {words.map((word, i) => (
        <Word key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
