"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * CSS animations the browser can't hand to the graphics card (they repaint). Left alone, each
 * one makes it redo its work on every screen refresh, 144 times a second on many computers.
 */
const REPAINTING = new Set(["gradient-x", "beam-spin", "month-glow"]);
const FRAME_MS = 1000 / 30;
const SCAN_EVERY = 15; // ticks between looks for new animations (about half a second)

/**
 * Plays those animations at 30 frames a second: same keyframes and timing from CSS, with the
 * clock moved from here. Holds still off screen and while the page scrolls.
 */
export function SteppedAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    // animation -> its own time minus the page clock, so each keeps its delay and phase
    const driven = new Map<CSSAnimation, number>();
    let ticks = 0;

    const scan = () => {
      for (const a of document.getAnimations()) {
        if (!(a instanceof CSSAnimation) || !REPAINTING.has(a.animationName) || driven.has(a)) continue;
        driven.set(a, Number(a.currentTime ?? 0) - performance.now());
        a.pause();
      }
    };

    const tick = () => {
      if (ticks++ % SCAN_EVERY === 0) scan();
      if (root.hasAttribute("data-scrolling")) return;
      const now = performance.now();
      for (const [a, offset] of driven) {
        const el = (a.effect as KeyframeEffect | null)?.target;
        if (!el?.isConnected) driven.delete(a);
        else if (!el.closest("[data-offscreen]")) a.currentTime = now + offset;
      }
    };

    tick();
    const timer = window.setInterval(tick, FRAME_MS);
    return () => {
      window.clearInterval(timer);
      for (const a of driven.keys()) a.play();
    };
  }, [pathname]);

  return null;
}
