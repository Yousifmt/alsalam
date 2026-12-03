"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Counts up from 0 the first time it scrolls into view. */
export function Counter({
  to,
  suffix = "",
  duration = 1.8,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  // The number is written straight into the DOM on each frame: no React re-render per frame
  useEffect(() => {
    const el = numRef.current;
    if (!inView || !el) return;
    const show = (v: number) => (el.textContent = Math.round(v).toLocaleString("en-US"));
    if (reduce) {
      show(to);
      return;
    }
    const controls = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: show });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      <span ref={numRef} className="tabular-nums">
        0
      </span>
      {suffix}
    </span>
  );
}
