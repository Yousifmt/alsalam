"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks page sections that are scrolled out of view with `data-offscreen`; globals.css then
 * pauses their looping CSS animations (spinning rings, border beams, glowing months…), so the
 * browser only animates what the visitor can actually see.
 */
export function PauseOffscreen() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll("main section, footer").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    scan();
    // Sections can mount after this runs (streaming, client navigation)
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector("main") ?? document.body, { childList: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
