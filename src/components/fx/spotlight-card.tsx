"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Writes the pointer position into --mx / --my so the .spotlight glow can follow it. */
export function trackSpotlight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

type Props = React.HTMLAttributes<HTMLDivElement>;

/** Glass card whose border and surface light up under the cursor. */
export const SpotlightCard = React.forwardRef<HTMLDivElement, Props>(function SpotlightCard(
  { className, onPointerMove, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        trackSpotlight(e);
        onPointerMove?.(e);
      }}
      className={cn("spotlight glass-card rounded-3xl", className)}
      {...rest}
    >
      {children}
    </div>
  );
});
