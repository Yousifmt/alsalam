"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SPEED = 0.85; // distance per wheel notch, compared with the browser's own
const GLIDE = 110; // ms: larger = longer, softer glide

/** True if the element under the pointer (or a parent) has its own scrolling area. */
function inScroller(node: EventTarget | null) {
  for (let el = node as HTMLElement | null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return true;
  }
  return false;
}

/**
 * 1. Mouse wheel: glides to the target instead of jumping, a little slower than usual.
 *    Touch screens and trackpads keep their own scrolling, which is already smooth.
 * 2. While the page moves, <html> gets `data-scrolling`: looping animations pause for that
 *    moment (globals.css, network-canvas), leaving the browser free to scroll.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      root.setAttribute("data-scrolling", "");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => root.removeAttribute("data-scrolling"), 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      root.removeAttribute("data-scrolling");
    };
  }, []);

  useEffect(() => {
    const smooth =
      !pathname?.startsWith("/admin") && // the staff dashboard is a work tool: plain scrolling
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!smooth) return;

    let raf = 0;
    let target = 0;
    let position = 0;
    let last = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const step = (now: number) => {
      // someone else moved the page (scrollbar, a link, the keyboard): let them
      if (Math.abs(window.scrollY - position) > 3) return stop();
      const dt = Math.min(64, now - last);
      last = now;
      position += (target - position) * (1 - Math.exp(-dt / GLIDE));
      const done = Math.abs(target - position) < 0.6;
      window.scrollTo({ top: done ? target : position, behavior: "instant" });
      position = window.scrollY;
      if (done || Math.abs(target - position) < 1) return stop();
      raf = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      const pixels = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      if (
        e.defaultPrevented ||
        e.ctrlKey || // zoom
        e.shiftKey || // sideways
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        Math.abs(pixels) < 40 || // trackpad: small, frequent steps
        document.body.style.overflow === "hidden" || // a menu or panel is open
        document.body.hasAttribute("data-scroll-locked") ||
        inScroller(e.target)
      ) {
        stop();
        return;
      }
      e.preventDefault();
      const max = root.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, (raf ? target : window.scrollY) + pixels * SPEED));
      if (!raf) {
        position = window.scrollY;
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const root = document.documentElement;
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname]);

  return null;
}
