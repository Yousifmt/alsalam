"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { CourseCard } from "@/components/course-card";
import { SectionHeading } from "@/components/fx/section-heading";
import { COURSES } from "@/lib/courses";
import { HOME_COPY } from "./copy";

export function CoursesShowcase() {
  const { lang } = useLanguage();
  const t = HOME_COPY[lang].courses;

  return (
    <section id="courses" className="relative py-16 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(245,130,31,0.08),transparent_60%)]"
      />
      <div className="container relative">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:mt-16 lg:grid-cols-2 lg:gap-8">
          {COURSES.map((course, i) => (
            <Reveal key={course.slug} delay={i * 120} className="h-full">
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center md:mt-12" delay={150}>
          <Link
            href="/courses"
            className="btn-glass group inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
