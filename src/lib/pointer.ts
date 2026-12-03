import type { PointerEvent as ReactPointerEvent } from "react";

type Box = { x: number; y: number; w: number; h: number };

// Element boxes in page coordinates. Each is measured once per hover, so moving the
// pointer never forces the browser to recalculate layout in the middle of a frame.
const boxes = new WeakMap<Element, Box>();

/** Pointer position relative to the event's currentTarget, plus that element's size. */
export function pointerIn(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  let b = boxes.get(el);
  if (!b) {
    const r = el.getBoundingClientRect();
    b = { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
    boxes.set(el, b);
  }
  return { x: e.pageX - b.x, y: e.pageY - b.y, w: b.w, h: b.h };
}

/** Drop the cached box (call on pointer leave/cancel, so the next hover measures afresh). */
export function forgetBox(e: ReactPointerEvent<HTMLElement>) {
  boxes.delete(e.currentTarget);
}
