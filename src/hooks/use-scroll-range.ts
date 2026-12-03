"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useMotionValue, useMotionValueEvent, useScroll, type MotionValue } from "framer-motion";

/** The element's position in the page and the viewport height, in px. */
export type ScrollBox = { top: number; height: number; vh: number };

/** Returns [scrollY at which progress is 0, scrollY at which it is 1]. */
export type ScrollRange = (box: ScrollBox) => [number, number];

/**
 * Scroll progress (0 → 1) of an element through the viewport, like framer-motion's
 * useScroll({ target }), except the element is measured only when the layout changes
 * (resize, content above it growing), never on every scroll frame. That per-frame
 * measuring forced a synchronous layout and was the main cost of scrolling.
 */
export function useScrollRange(ref: RefObject<HTMLElement>, range: ScrollRange): MotionValue<number> {
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const box = useRef<ScrollBox | null>(null);
  const rangeRef = useRef(range);
  rangeRef.current = range;

  const update = (y: number) => {
    if (!box.current) return;
    const [a, b] = rangeRef.current(box.current);
    const v = b === a ? (y >= b ? 1 : 0) : (y - a) / (b - a);
    progress.set(Math.min(1, Math.max(0, v)));
  };
  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      // offsetTop ignores transforms, so an ancestor's reveal animation doesn't skew the result
      let top = 0;
      for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
      box.current = { top, height: el.offsetHeight, vh: window.innerHeight };
      update(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.body); // anything above the element changing height moves it
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);

  return progress;
}
