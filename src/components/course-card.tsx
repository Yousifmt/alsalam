"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, Globe, Laptop2, ShieldCheck, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { trackSpotlight } from "@/components/fx/spotlight-card";
import { forgetBox, pointerIn } from "@/lib/pointer";
import type { Course } from "@/lib/courses";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS: Record<Course["icon"], LucideIcon> = { Laptop2, ShieldCheck };

/** Course card: tilts in 3D toward the cursor, glows along its border, zooms its image. */
export function CourseCard({
  course,
  className,
  priority = false,
}: {
  course: Course;
  className?: string;
  /** Set when the card is above the fold (the /courses page), so its photo loads first */
  priority?: boolean;
}) {
  const { lang, isArabic } = useLanguage();
  const c = course[lang];
  const Icon = ICONS[course.icon];
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 170, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 170, damping: 18 });

  const L = isArabic
    ? { details: "التفاصيل", register: "سجّل الآن" }
    : { details: "Details", register: "Register" };

  const href = `/courses/${course.slug}`;

  return (
    <motion.article
      onPointerMove={(e) => {
        trackSpotlight(e);
        if (reduce || e.pointerType !== "mouse") return;
        const p = pointerIn(e);
        mx.set(p.x / p.w - 0.5);
        my.set(p.y / p.h - 0.5);
      }}
      onPointerLeave={(e) => {
        forgetBox(e);
        mx.set(0);
        my.set(0);
      }}
      onPointerCancel={forgetBox}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("spotlight glass-card group relative flex h-full flex-col overflow-hidden rounded-[28px]", className)}
    >
      {/* Image */}
      <div className="relative aspect-[16/9]">
        {/* The photo melts into the glass body instead of ending on a hard edge */}
        <div className="mask-fade-bottom absolute inset-0 overflow-hidden">
          <Image
            src={course.image.src}
            alt={course.title}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            priority={priority}
            draggable={false}
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            data-ai-hint={course.image.aiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5">
          <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md">
            {c.level}
          </span>
        </div>
        <span className="absolute bottom-4 start-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-amber to-primary text-[#170b02] shadow-[0_10px_30px_-6px_rgba(245,130,31,0.7)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
          <Icon className="h-7 w-7" />
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 pt-4 md:p-8 md:pt-5">
        <h3 className="font-display text-2xl font-semibold text-white md:text-3xl">
          {/* Stretched link: the whole card opens the course */}
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-[28px] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-primary/70"
          >
            <bdi>{course.title}</bdi>
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{c.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          <li className="chip">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {c.duration}
          </li>
          <li className="chip">
            <Globe className="h-3.5 w-3.5 text-primary" />
            {c.mode}
          </li>
        </ul>

        <div className="relative z-10 mt-auto flex gap-3 pt-7">
          <a
            href={whatsappLink(c.registrationMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold"
          >
            {L.register}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href={href}
            className="btn-glass inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium"
          >
            {L.details}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
