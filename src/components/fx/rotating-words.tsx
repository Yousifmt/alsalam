"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Cycles through words with a soft rise-and-blur crossfade (the line is never empty). */
export function RotatingWords({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const key = words.join("|");

  // Start over when the word list changes (e.g. language switch)
  useEffect(() => setIndex(0), [key]);

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [key, words.length, interval, reduce]);

  const word = words[index % words.length];

  return (
    <span className={cn("relative inline-grid", className)}>
      {/* Old and new word share one grid cell, so they overlap instead of taking turns */}
      <AnimatePresence initial={false}>
        <motion.span
          key={`${key}-${index}`}
          initial={{ y: "0.4em", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-0.4em", opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block whitespace-nowrap pb-[0.12em] text-gradient-brand animate-gradient-x [grid-area:1/1]"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
