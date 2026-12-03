"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type RefObject } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Award, Laptop2, ShieldCheck, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Aurora } from "@/components/fx/aurora";
import { Magnetic } from "@/components/fx/magnetic";
import { NetworkCanvas } from "@/components/fx/network-canvas";
import { RotatingWords } from "@/components/fx/rotating-words";
import { enterDelay } from "@/components/fx/section-heading";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { useScrollRange } from "@/hooks/use-scroll-range";
import { forgetBox, pointerIn } from "@/lib/pointer";
import { cn } from "@/lib/utils";
import { HOME_COPY, type HomeCopy } from "./copy";

export function Hero() {
  const { lang } = useLanguage();
  const t = HOME_COPY[lang].hero;
  const ref = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Pointer position over the hero, from -0.5 to 0.5 — drives the parallax
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });

  // As the hero scrolls away, the copy drifts up and fades, the visual sinks slightly
  // (same as offset ["start start", "end start"])
  const scrollYProgress = useScrollRange(ref, ({ top, height }) => [top, top + height]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        const p = pointerIn(e);
        // Written on the glow layer itself, so only that layer is restyled, not the whole hero
        spotRef.current?.style.setProperty("--hx", `${p.x}px`);
        spotRef.current?.style.setProperty("--hy", `${p.y}px`);
        if (reduce || e.pointerType !== "mouse") return;
        px.set(p.x / p.w - 0.5);
        py.set(p.y / p.h - 0.5);
      }}
      onPointerLeave={(e) => {
        forgetBox(e);
        px.set(0);
        py.set(0);
      }}
      onPointerCancel={forgetBox}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 md:pb-24 md:pt-32"
    >
      <Backdrop spotRef={spotRef} />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Copy */}
          <motion.div style={{ y: contentY, opacity: contentOpacity }} className="text-center lg:text-start">
            <MobileEmblem />
            <div className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pe-1.5 ps-1.5 text-[13px] sm:pe-4 text-white/80 backdrop-blur-md">
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                {t.badgeTag}
              </span>
              <span className="hidden sm:inline">{t.badge}</span>
            </div>

            <h1
              className="hero-in mt-7 font-display text-[2.3rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[3.5rem] xl:text-[4.1rem]"
              style={enterDelay(120)}
            >
              <span className="sr-only">{`${t.lead} ${t.rotating[0]} ${t.tail}`}</span>
              <span aria-hidden className="block text-gradient-silver">
                {t.lead}
              </span>
              <span aria-hidden className="block">
                <RotatingWords words={t.rotating} />
              </span>
              <span aria-hidden className="block text-gradient-silver">
                {t.tail}
              </span>
            </h1>

            <p
              className="hero-in mx-auto mt-6 max-w-md text-balance text-base leading-relaxed text-white/65 sm:text-lg lg:mx-0"
              style={enterDelay(240)}
            >
              {t.subtitle}
            </p>

            <div
              className="hero-in mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
              style={enterDelay(360)}
            >
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={whatsappLink(WA_MESSAGES.reserve[lang])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow group inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 text-base font-semibold sm:w-auto"
                >
                  {t.ctaPrimary}
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href="/courses"
                  className="btn-glass inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-medium sm:w-auto"
                >
                  {t.ctaSecondary}
                </Link>
              </Magnetic>
            </div>

          </motion.div>

          {/* Interactive emblem (desktop) */}
          <motion.div style={{ y: visualY, scale: visualScale }} className="relative hidden lg:block">
            <OrbitVisual t={t} sx={sx} sy={sy} />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 hidden justify-center md:flex">
        <a
          href="#about"
          className="hero-in flex flex-col items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/45 transition-colors hover:text-white/80"
          style={enterDelay(900)}
        >
          {t.scroll}
          <span className="relative h-12 w-px overflow-hidden bg-white/10">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-primary animate-scroll-cue" />
          </span>
        </a>
      </div>
    </section>
  );
}

function Backdrop({ spotRef }: { spotRef: RefObject<HTMLDivElement> }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Aurora />
      <div className="absolute inset-0 bg-grid mask-radial" />
      {/* Receding grid floor: the inner layer slides one tile and loops, on the GPU */}
      <div className="absolute inset-x-0 bottom-0 h-[42%] overflow-hidden [perspective:520px]">
        <div className="absolute inset-x-[-60%] bottom-[-5%] top-0 origin-bottom overflow-hidden mask-fade-top [transform:rotateX(62deg)]">
          <div className="absolute inset-x-0 -top-14 bottom-0 bg-grid-strong animate-grid-move" />
        </div>
      </div>
      <NetworkCanvas className="opacity-90" />
      <div ref={spotRef} className="hero-spot absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

/** Phones and tablets: the logo inside spinning rings (the full orbit scene is desktop-only). */
function MobileEmblem() {
  return (
    <div aria-hidden className="hero-in relative mx-auto mb-8 h-28 w-28 sm:h-32 sm:w-32 lg:hidden">
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(245,130,31,0.42),rgba(99,102,241,0.16)_60%,transparent)] blur-xl animate-pulse-glow" />
      <Ring
        className="inset-0 border-white/[0.1] animate-spin-slower"
        dots={[
          { at: "top", tone: "orange" },
          { at: "bottom", tone: "indigo" },
        ]}
      />
      <Ring className="inset-[14%] border-dashed border-primary/35 animate-spin-reverse" dots={[{ at: "left", tone: "white" }]} />
      <div className="glass absolute inset-[27%] grid place-items-center rounded-full shadow-[0_0_50px_-8px_rgba(245,130,31,0.6)]">
        <Image src="/images/logo-mark.png" alt="" width={96} height={96} priority draggable={false} className="h-[80%] w-[80%]" />
      </div>
    </div>
  );
}

const DOT_POSITION = {
  top: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
  bottom: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
  left: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
  right: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
} as const;

const DOT_TONE = {
  orange: "bg-primary shadow-[0_0_16px_4px_rgba(245,130,31,0.75)]",
  indigo: "bg-indigo-400 shadow-[0_0_16px_4px_rgba(129,140,248,0.7)]",
  white: "bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.6)]",
} as const;

function Ring({
  className,
  dots,
}: {
  className: string;
  dots: { at: keyof typeof DOT_POSITION; tone: keyof typeof DOT_TONE }[];
}) {
  return (
    <div className={cn("absolute rounded-full border", className)}>
      {dots.map((d) => (
        <span key={d.at} className={cn("absolute h-2.5 w-2.5 rounded-full", DOT_POSITION[d.at], DOT_TONE[d.tone])} />
      ))}
    </div>
  );
}

function OrbitVisual({
  t,
  sx,
  sy,
}: {
  t: HomeCopy["hero"];
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}) {
  const rotateX = useTransform(sy, (v) => v * -14);
  const rotateY = useTransform(sx, (v) => v * 14);
  const nearX = useTransform(sx, (v) => v * 46);
  const nearY = useTransform(sy, (v) => v * 46);
  const farX = useTransform(sx, (v) => v * -26);
  const farY = useTransform(sy, (v) => v * -26);
  const coreX = useTransform(sx, (v) => v * 14);
  const coreY = useTransform(sy, (v) => v * 14);

  return (
    <div className="hero-in relative mx-auto aspect-square w-full max-w-[540px]" style={enterDelay(200)}>
      <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }} className="absolute inset-0">
        <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgba(245,130,31,0.45),rgba(99,102,241,0.18)_55%,transparent)] blur-2xl animate-pulse-glow" />
        <Ring
          className="inset-0 border-white/[0.08] animate-spin-slower"
          dots={[
            { at: "top", tone: "orange" },
            { at: "bottom", tone: "indigo" },
          ]}
        />
        <Ring className="inset-[12%] border-dashed border-white/[0.14] animate-spin-reverse" dots={[{ at: "left", tone: "white" }]} />
        <Ring
          className="inset-[25%] border-primary/30 shadow-[0_0_60px_-12px_rgba(245,130,31,0.6),inset_0_0_40px_-12px_rgba(245,130,31,0.4)] animate-spin-slow"
          dots={[{ at: "right", tone: "orange" }]}
        />
        <motion.div style={{ x: coreX, y: coreY }} className="absolute inset-[33%]">
          <div className="glass grid h-full w-full place-items-center rounded-full shadow-[0_0_90px_-10px_rgba(245,130,31,0.55)]">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={220}
              height={220}
              priority
              draggable={false}
              className="h-[80%] w-[80%] drop-shadow-[0_12px_30px_rgba(245,130,31,0.35)]"
            />
          </div>
        </motion.div>
      </motion.div>

      <motion.div style={{ x: nearX, y: nearY }} className="absolute start-[-4%] top-[8%]">
        <FloatCard icon={ShieldCheck} title="CompTIA Security+" meta={t.cards.secMeta} />
      </motion.div>
      <motion.div style={{ x: farX, y: farY }} className="absolute end-[-2%] top-[22%]">
        <StatusPill label={t.cards.open} sub={t.cards.openSub} delay={1.2} />
      </motion.div>
      <motion.div style={{ x: farX, y: farY }} className="absolute bottom-[18%] start-[-6%]">
        <FloatCard small icon={Award} title={t.cards.recognized} meta={t.cards.recognizedSub} delay={2.4} />
      </motion.div>
      <motion.div style={{ x: nearX, y: nearY }} className="absolute bottom-[5%] end-[-4%]">
        <FloatCard icon={Laptop2} title="CompTIA A+" meta={t.cards.aMeta} delay={0.8} />
      </motion.div>
    </div>
  );
}

function FloatCard({
  icon: Icon,
  title,
  meta,
  delay = 0,
  small = false,
}: {
  icon: LucideIcon;
  title: string;
  meta: string;
  delay?: number;
  small?: boolean;
}) {
  return (
    <div
      className="glass flex animate-float items-center gap-3 rounded-2xl px-4 py-3"
      style={{ animationDelay: `${delay}s` }}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 text-primary ring-1 ring-inset ring-primary/30",
          small ? "h-9 w-9" : "h-11 w-11"
        )}
      >
        <Icon className={small ? "h-4 w-4" : "h-5 w-5"} />
      </span>
      <span className="leading-tight">
        <span className={cn("block whitespace-nowrap font-semibold text-white", small ? "text-[13px]" : "text-sm")}>
          <bdi>{title}</bdi>
        </span>
        <span className="mt-1 block whitespace-nowrap text-xs text-white/55">{meta}</span>
      </span>
    </div>
  );
}

function StatusPill({ label, sub, delay = 0 }: { label: string; sub: string; delay?: number }) {
  return (
    <div
      className="glass flex animate-float items-center gap-3 rounded-full py-2 pe-5 ps-2"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-emerald-400/15">
        <span className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping-soft" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.8)]" />
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-[13px] font-semibold text-white">{label}</span>
        <span className="mt-0.5 block whitespace-nowrap text-[11px] text-white/55">{sub}</span>
      </span>
    </div>
  );
}
