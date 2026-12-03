"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin glowing reading-progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-brand-amber via-primary to-[#ff5a36] shadow-[0_0_12px_rgba(245,130,31,0.8)] rtl:origin-right"
    />
  );
}
