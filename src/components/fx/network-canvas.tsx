"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; tone: 0 | 1 | 2 };

// brand orange, indigo, ice-white
const TONES = ["245,130,31", "129,140,248", "226,232,255"] as const;
const POINTER_RADIUS = 190;
const FRAME_MS = 1000 / 30;
const STEP_MS = 1000 / 60; // one movement step

/**
 * Interactive "network" background: drifting nodes that link up when close,
 * and reach toward the visitor's cursor (or finger) with orange threads.
 * Draws at 30 frames a second and holds still while the page scrolls, to stay light.
 * Pauses when off-screen or in a background tab; static for reduced motion.
 */
export function NetworkCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const pointer = { x: 0, y: 0, active: false };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    // Canvas position in page coordinates, refreshed on resize: pointer moves never read layout
    let pageLeft = 0;
    let pageTop = 0;
    let linkDist = 140;
    let raf = 0;
    let running = false;
    let onScreen = true;

    const spawn = (): Particle => {
      const roll = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.6,
        tone: roll < 0.3 ? 0 : roll < 0.65 ? 1 : 2,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      pageLeft = rect.left + window.scrollX;
      pageTop = rect.top + window.scrollY;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      linkDist = width < 640 ? 105 : 145;
      const target = Math.max(22, Math.min(75, Math.round((width * height) / 17000)));
      if (particles.length > target) particles.length = target;
      while (particles.length < target) particles.push(spawn());
      for (const p of particles) {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      }
    };

    // Lines are grouped into a few opacity steps and stroked once per step,
    // instead of one stroke call (and one new colour string) per line.
    const STEPS = 12;
    const links: number[][] = Array.from({ length: STEPS }, () => []);
    const threads: number[][] = Array.from({ length: STEPS }, () => []);
    const strokeBuckets = (buckets: number[][], rgb: string, maxAlpha: number) => {
      for (let s = 0; s < STEPS; s++) {
        const seg = buckets[s];
        if (!seg.length) continue;
        ctx.strokeStyle = `rgba(${rgb},${(((s + 0.5) / STEPS) * maxAlpha).toFixed(3)})`;
        ctx.beginPath();
        for (let k = 0; k < seg.length; k += 4) {
          ctx.moveTo(seg[k], seg[k + 1]);
          ctx.lineTo(seg[k + 2], seg[k + 3]);
        }
        ctx.stroke();
        seg.length = 0;
      }
    };
    const step = (strength: number) => Math.min(STEPS - 1, Math.floor(strength * STEPS));

    const move = () => {
      const pointerSq = POINTER_RADIUS * POINTER_RADIUS;
      for (const p of particles) {
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < pointerSq && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = (1 - d / POINTER_RADIUS) * 0.015;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.986;
        p.vy *= 0.986;
        if (Math.abs(p.vx) + Math.abs(p.vy) < 0.15) {
          p.vx += (Math.random() - 0.5) * 0.05;
          p.vy += (Math.random() - 0.5) * 0.05;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkSq = linkDist * linkDist;
      const pointerSq = POINTER_RADIUS * POINTER_RADIUS;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkSq) {
            links[step(1 - Math.sqrt(d2) / linkDist)].push(a.x, a.y, b.x, b.y);
          }
        }
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < pointerSq) {
            threads[step(1 - Math.sqrt(d2) / POINTER_RADIUS)].push(a.x, a.y, pointer.x, pointer.y);
          }
        }
      }
      strokeBuckets(links, "129,140,248", 0.32);
      strokeBuckets(threads, "245,130,31", 0.7);

      for (const p of particles) {
        const tone = TONES[p.tone];
        if (p.tone === 0) {
          ctx.fillStyle = `rgba(${tone},0.14)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${tone},0.95)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let timer = 0;
    // The browser is only woken for frames that are drawn. Asking for every screen refresh and
    // skipping most of them made it redo the page's animations 144 times a second on fast screens.
    const next = () => {
      // Well short of a frame: timers often fire late (up to 16ms on Windows), and
      // requestAnimationFrame then waits for the screen's next refresh anyway
      timer = window.setTimeout(() => (raf = requestAnimationFrame(loop)), FRAME_MS - 9);
    };
    let movedAt = 0;
    let owed = 0; // time not yet turned into movement
    const loop = (now: number) => {
      next();
      // Same drifting speed (60 steps a second) however many frames actually get drawn
      owed += Math.min(100, now - movedAt);
      movedAt = now;
      if (document.documentElement.hasAttribute("data-scrolling")) {
        owed = 0;
        return;
      }
      for (; owed >= STEP_MS; owed -= STEP_MS) move();
      draw();
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      movedAt = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    const sync = () => (onScreen && !document.hidden ? start() : stop());

    const onPointerMove = (e: PointerEvent) => {
      const x = e.pageX - pageLeft;
      const y = e.pageY - pageTop;
      pointer.x = x;
      pointer.y = y;
      pointer.active = x >= 0 && y >= 0 && x <= width && y <= height;
    };
    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") pointer.active = false;
    };
    const onLeaveWindow = () => {
      pointer.active = false;
    };

    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
