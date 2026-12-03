"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  GraduationCap,
  Laptop2,
  ListChecks,
  Phone,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Magnetic } from "@/components/fx/magnetic";
import { Eyebrow, enterDelay } from "@/components/fx/section-heading";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { getCourse, type Course, type CourseSlug } from "@/lib/courses";
import { SITE, whatsappLink } from "@/lib/site";

const ICONS: Record<Course["icon"], LucideIcon> = { Laptop2, ShieldCheck };

function BlockTitle({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-white md:text-3xl">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
        <Icon className="h-5 w-5" />
      </span>
      {children}
    </h2>
  );
}

/** Full course page: parallax hero, outcomes, syllabus, audience, sticky enrol card. */
export function CourseDetail({ slug }: { slug: CourseSlug }) {
  const course = getCourse(slug);
  const { isArabic, lang } = useLanguage();
  const c = course[lang];
  const Icon = ICONS[course.icon];
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 140]);
  const imageScale = useTransform(scrollY, [0, 700], [1.06, reduce ? 1.06 : 1.16]);

  const registerHref = whatsappLink(c.registrationMessage);

  const t = isArabic
    ? {
        home: "الرئيسية",
        courses: "الدورات",
        register: "سجّل الآن",
        back: "الرجوع إلى الدورات",
        learnTitle: "ماذا ستتعلم",
        syllabusTitle: "نظرة عامة على المنهج",
        whoForTitle: "لمن هذه الدورة؟",
        prereqTitle: "المتطلبات المسبقة",
        careersTitle: "إلى أين يمكن أن تأخذك",
        quickFacts: "تفاصيل الدورة",
        program: "برنامج تدريبي",
        call: `اتصل على ${SITE.phone}`,
        question: "لديك سؤال؟",
        ask: "أرسل لنا رسالة",
        labels: { duration: "المدة", mode: "النظام", startDate: "تاريخ البدء", level: "المستوى" },
      }
    : {
        home: "Home",
        courses: "Courses",
        register: "Register Now",
        back: "Back to Courses",
        learnTitle: "What you’ll learn",
        syllabusTitle: "Syllabus overview",
        whoForTitle: "Who is this for?",
        prereqTitle: "Prerequisites",
        careersTitle: "Where it can take you",
        quickFacts: "Quick facts",
        program: "Training program",
        call: `Call ${SITE.phone}`,
        question: "Have a question?",
        ask: "Send us a message",
        labels: { duration: "Duration", mode: "Mode", startDate: "Start Date", level: "Level" },
      };

  const facts = [
    { I: Clock, k: t.labels.duration, v: c.duration },
    { I: Globe, k: t.labels.mode, v: c.mode },
    { I: Calendar, k: t.labels.startDate, v: c.startDate },
    { I: GraduationCap, k: t.labels.level, v: c.level },
  ];

  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
      {/* HERO */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden pb-16 pt-36 md:min-h-[80vh] md:pb-24">
        <motion.div aria-hidden style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
          <Image src={course.image.src} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/40 to-transparent rtl:bg-gradient-to-l" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />

        <div className="container">
          <nav aria-label="Breadcrumb" className="hero-in flex items-center gap-2 text-sm text-white/55">
            <Link href="/" className="transition-colors hover:text-white">
              {t.home}
            </Link>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            <Link href="/courses" className="transition-colors hover:text-white">
              {t.courses}
            </Link>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            <span className="text-white/90">
              <bdi>{course.title}</bdi>
            </span>
          </nav>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-2" style={enterDelay(80)}>
            <Eyebrow>{c.level}</Eyebrow>
            <span className="chip">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" />
              CompTIA
            </span>
          </div>

          <h1
            className="hero-in mt-6 flex items-center gap-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-7xl"
            style={enterDelay(160)}
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-amber to-primary text-[#170b02] shadow-[0_10px_40px_-6px_rgba(245,130,31,0.75)] md:h-20 md:w-20 md:rounded-3xl">
              <Icon className="h-7 w-7 md:h-10 md:w-10" />
            </span>
            <bdi className="text-gradient-silver pb-[0.08em]">{course.title}</bdi>
          </h1>

          <p className="hero-in mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg" style={enterDelay(240)}>
            {c.summary}
          </p>

          <ul className="hero-in mt-8 flex flex-wrap gap-3" style={enterDelay(320)}>
            {facts.slice(0, 3).map(({ I, v }) => (
              <li key={v} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white">
                <I className="h-4 w-4 text-primary" />
                {v}
              </li>
            ))}
          </ul>

          <div className="hero-in mt-10 flex flex-col gap-3 sm:flex-row" style={enterDelay(400)}>
            <Magnetic className="w-full sm:w-auto">
              <a
                href={registerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-semibold sm:w-auto"
              >
                {t.register}
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Link
                href="/courses"
                className="btn-glass inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-base font-medium sm:w-auto"
              >
                <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
                {t.back}
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="container relative py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-16 lg:col-span-8">
            {/* Outcomes */}
            <div>
              <Reveal>
                <BlockTitle icon={CheckCircle2}>{t.learnTitle}</BlockTitle>
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {c.outcomes.map((o, i) => (
                  <Reveal key={o} delay={i * 80} className={i === c.outcomes.length - 1 && c.outcomes.length % 2 ? "sm:col-span-2" : undefined}>
                    <SpotlightCard className="flex h-full items-start gap-4 p-5 md:p-6">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <p className="leading-relaxed text-white/85">{o}</p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Syllabus */}
            <div>
              <Reveal>
                <BlockTitle icon={ListChecks}>{t.syllabusTitle}</BlockTitle>
              </Reveal>
              <ol className="mt-8 space-y-4">
                {c.syllabus.map((sec, i) => (
                  <Reveal key={sec.title} as="li" delay={i * 90}>
                    <SpotlightCard className="flex gap-5 p-6 md:gap-7 md:p-7">
                      <span className="font-display text-3xl font-semibold tabular-nums text-gradient-brand md:text-4xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white md:text-xl">{sec.title}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {sec.points.map((p) => (
                            <li key={p} className="chip text-[13px]">
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* Audience / Prerequisites */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: t.whoForTitle, icon: Users, items: c.audience },
                { title: t.prereqTitle, icon: ListChecks, items: c.prerequisites },
              ].map((block, i) => (
                <Reveal key={block.title} delay={i * 100} className="h-full">
                  <SpotlightCard className="h-full p-6 md:p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/25">
                        <block.icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">{block.title}</h3>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-muted-foreground">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>

            {/* Careers */}
            <Reveal>
              <div className="rounded-3xl bg-gradient-to-br from-primary/[0.12] via-white/[0.03] to-transparent p-6 ring-1 ring-inset ring-primary/20 md:p-8">
                <h2 className="font-display text-xl font-semibold text-white md:text-2xl">{t.careersTitle}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.careers.map((role) => (
                    <li key={role} className="chip px-4 py-2 text-sm text-white">
                      <ArrowUpRight className="h-4 w-4 text-primary rtl:-scale-x-100" />
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* SIDEBAR — sticky on the outer wrapper, not inside Reveal */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={100}>
                <div className="border-beam glass-card rounded-3xl p-6 md:p-7">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-amber to-primary text-[#170b02]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs text-white/50">{t.program}</p>
                      <p className="font-display text-lg font-semibold text-white">
                        <bdi>{course.title}</bdi>
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{t.quickFacts}</h3>
                  <dl className="mt-3 divide-y divide-white/[0.06]">
                    {facts.map(({ I, k, v }) => (
                      <div key={k} className="flex items-center justify-between gap-4 py-3.5">
                        <dt className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <I className="h-4 w-4 text-primary" />
                          {k}
                        </dt>
                        <dd className="text-end text-sm font-medium text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href={registerHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold"
                  >
                    {t.register}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.phoneHref}
                    className="btn-glass mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    {t.call}
                  </a>
                  <p className="mt-5 text-center text-sm text-muted-foreground">
                    {t.question}{" "}
                    <Link href="/contact#contact-form" className="font-medium text-primary hover:underline">
                      {t.ask}
                    </Link>
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
