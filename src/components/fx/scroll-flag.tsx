"use client";

import { useEffect } from "react";

/**
 * While the page moves, <html> gets `data-scrolling`: looping animations pause for that moment
 * (globals.css, network-canvas, stepped-animations), leaving the browser free to scroll.
 *
 * Scrolling itself is left to the browser on purpose. It runs apart from the page's scripts, so
 * it stays smooth even when they are busy; moving the page from JavaScript (as this file once
 * did for the mouse wheel) stuttered on computers.
 */
export function ScrollFlag() {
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

  return null;
}
