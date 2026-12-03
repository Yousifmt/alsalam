// src/app/courses/page.tsx
"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, Laptop2, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CourseCard } from "@/components/course-card";
import { CtaBand } from "@/components/cta-band";
import { useLanguage } from "@/components/lang-context";
import { PageHero } from "@/components/fx/page-hero";
import { SectionHeading } from "@/components/fx/section-heading";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { IconBadge } from "@/components/home/why-us";
import { COURSES } from "@/lib/courses";

export default function CoursesPage() {
  const { isArabic } = useLanguage();

  const copy = isArabic
    ? {
        eyebrow: "الدورات التدريبية",
        title: "شهادات تنقل مسيرتك إلى الأمام",
        subtitle: "استكشف دوراتنا الاحترافية المصمّمة للارتقاء بمسارك الوظيفي.",
        helperEyebrow: "لست متأكدًا من أين تبدأ؟",
        helperTitle: "اعثر على نقطة انطلاقك",
        options: [
          {
            slug: "comptia-a-plus",
            icon: Laptop2,
            when: "جديد في عالم التقنية؟",
            then: "ابدأ بـ CompTIA A+‎",
            why: "يكفي الإلمام الأساسي بالحاسوب — ابنِ أساسك في العتاد وأنظمة التشغيل واستكشاف الأعطال.",
          },
          {
            slug: "comptia-security-plus",
            icon: ShieldCheck,
            when: "تعرف أساسيات الشبكات؟",
            then: "انطلق مع CompTIA Security+‎",
            why: "انتقل إلى الأمن السيبراني: التهديدات، والهندسة الآمنة، والاستجابة للحوادث.",
          },
        ],
        more: "دورات أخرى قريبًا!",
        moreBody: "أخبرنا بما تودّ تعلّمه لاحقًا، وسنضعه في الحسبان.",
        moreCta: "اقترح دورة",
        dir: "rtl" as const,
      }
    : {
        eyebrow: "Our Courses",
        title: "Certifications that move your career forward",
        subtitle: "Explore our range of professional courses designed to advance your career.",
        helperEyebrow: "Not sure where to start?",
        helperTitle: "Find your starting point",
        options: [
          {
            slug: "comptia-a-plus",
            icon: Laptop2,
            when: "New to IT?",
            then: "Start with CompTIA A+",
            why: "Only basic computer skills needed — build your foundation in hardware, operating systems and troubleshooting.",
          },
          {
            slug: "comptia-security-plus",
            icon: ShieldCheck,
            when: "Know networking basics?",
            then: "Go for CompTIA Security+",
            why: "Move into cybersecurity: threats, secure architecture and incident response.",
          },
        ],
        more: "More courses coming soon!",
        moreBody: "Tell us what you’d like to learn next — we’re listening.",
        moreCta: "Suggest a course",
        dir: "ltr" as const,
      };

  return (
    <div dir={copy.dir}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

      {/* Course cards */}
      <section className="container pb-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2 lg:gap-8">
          {COURSES.map((course, index) => (
            <Reveal key={course.slug} delay={index * 120} className="h-full">
              <CourseCard course={course} priority />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Which course is right for me? */}
      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={copy.helperEyebrow} title={copy.helperTitle} />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {copy.options.map((o, i) => (
              <Reveal key={o.slug} delay={i * 100} className="h-full">
                <Link href={`/courses/${o.slug}`} className="group block h-full rounded-3xl">
                  <SpotlightCard className="flex h-full items-start gap-5 p-6 md:p-8">
                    <IconBadge icon={o.icon} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-muted-foreground">{o.when}</p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white md:text-2xl">{o.then}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.why}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary rtl:-scale-x-100" />
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* More coming soon */}
          <Reveal className="mt-4" delay={150}>
            <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center md:flex-row md:text-start">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[0.05] text-brand-amber ring-1 ring-inset ring-white/10">
                <Sparkles className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold text-white">{copy.more}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{copy.moreBody}</p>
              </div>
              <Link
                href="/contact#contact-form"
                className="btn-glass inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium"
              >
                <Compass className="h-4 w-4" />
                {copy.moreCta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
