"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { forgetBox, pointerIn } from "@/lib/pointer";

/** Writes the pointer position into --mx / --my so the .spotlight glow can follow it. */
export function trackSpotlight(e: React.PointerEvent<HTMLElement>) {
  const { x, y } = pointerIn(e);
  e.currentTarget.style.setProperty("--mx", `${x}px`);
  e.currentTarget.style.setProperty("--my", `${y}px`);
}

type Props = React.HTMLAttributes<HTMLDivElement>;

/** Glass card whose border and surface light up under the cursor. */
export const SpotlightCard = React.forwardRef<HTMLDivElement, Props>(function SpotlightCard(
  { className, onPointerMove, onPointerLeave, onPointerCancel, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        trackSpotlight(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        forgetBox(e);
        onPointerLeave?.(e);
      }}
      onPointerCancel={(e) => {
        forgetBox(e);
        onPointerCancel?.(e);
      }}
      className={cn("spotlight glass-card rounded-3xl", className)}
      {...rest}
    >
      {children}
    </div>
  );
});
