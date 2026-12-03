"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import {
  Award,
  CalendarDays,
  Check,
  MapPin,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/fx/section-heading";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { cn } from "@/lib/utils";
import { HOME_COPY } from "./copy";

export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/[0.04] text-primary shadow-[0_0_30px_-6px_rgba(245,130,31,0.55)] ring-1 ring-inset ring-primary/25">
      <Icon className="h-6 w-6" />
    </span>
  );
}

function CardText({ title, body }: { title: string; body: string }) {
  return (
    <>
      <h3 className="mt-5 font-display text-xl font-semibold text-white md:text-2xl">
        {title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
    </>
  );
}

const SLIDES = 5;
const SLIDE = "h-auto w-[86%] shrink-0 snap-center md:w-auto";

export function WhyUs() {
  const { lang } = useLanguage();
  const t = HOME_COPY[lang].why;

  // Phone carousel: which card is centred, and tap-to-jump from the dots
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onTrackScroll = () => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + 16; // card + gap-4
    setActive(Math.min(SLIDES - 1, Math.round(Math.abs(el.scrollLeft) / step)));
  };
  const goTo = (i: number) => {
    const card = trackRef.current?.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section id="why-us" className="relative py-16 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgba(99,102,241,0.14),transparent_70%)]"
      />
      <div className="container relative">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />

        {/* Phones: a swipeable row with snap points. md and up: the bento grid. */}
        <Reveal>
          <div
            ref={trackRef}
            onScroll={onTrackScroll}
            className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:mt-16 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6 lg:gap-5"
          >
            {/* Certifications — wide card with a live "terminal" */}
            <div className={cn(SLIDE, "md:col-span-2 lg:col-span-4")}>
              <SpotlightCard className="h-full p-6 md:p-9">
                <div className="grid h-full items-center gap-6 md:grid-cols-[1fr_1.15fr] md:gap-7">
                  <div>
                    <IconBadge icon={Award} />
                    <CardText {...t.certs} />
                  </div>
                  <Terminal />
                </div>
              </SpotlightCard>
            </div>

            {/* Trainers */}
            <div className={cn(SLIDE, "lg:col-span-2")}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                <IconBadge icon={Users} />
                <CardText {...t.trainers} />
                {/* Phones: a checklist panel that fills the card, like the other cards' visuals. md+: a row of chips. */}
                <div className="flex flex-1 flex-col pt-6 md:mt-auto md:flex-none">
                  <ul className="flex flex-1 flex-col justify-center gap-2.5 rounded-2xl bg-[#04050f]/60 p-4 ring-1 ring-inset ring-white/[0.06] md:flex-none md:flex-row md:flex-wrap md:justify-start md:gap-2 md:rounded-none md:bg-transparent md:p-0 md:ring-0">
                    {t.trainers.tags.map((tag) => (
                      <li key={tag} className="chip max-md:py-2.5 max-md:text-sm">
                        <Check className="h-3.5 w-3.5 text-primary" />
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </div>

            {/* In person */}
            <div className={cn(SLIDE, "lg:col-span-2")}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                <IconBadge icon={MapPin} />
                <CardText {...t.inPerson} />
                <div className="flex flex-1 flex-col pt-6 md:mt-auto md:flex-none md:pt-8">
                <Radar label={t.inPerson.pin} />
              </div>
              </SpotlightCard>
            </div>

            {/* Monthly batches */}
            <div className={cn(SLIDE, "lg:col-span-2")}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                <IconBadge icon={CalendarDays} />
                <CardText {...t.monthly} />
                <div className="flex flex-1 flex-col pt-6 md:mt-auto md:flex-none md:pt-8">
                <MonthGrid months={t.monthly.months} nowLabel={t.monthly.now} />
              </div>
              </SpotlightCard>
            </div>

            {/* Career support */}
            <div className={cn(SLIDE, "md:col-span-2 lg:col-span-2")}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                <IconBadge icon={TrendingUp} />
                <CardText {...t.career} />
                <div className="flex flex-1 flex-col pt-6 md:mt-auto md:flex-none md:pt-8">
                <GrowthChart />
              </div>
              </SpotlightCard>
            </div>
          </div>
        </Reveal>

        <div className="mt-5 flex justify-center gap-2 md:hidden">
          {Array.from({ length: SLIDES }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${i + 1} / ${SLIDES}`}
              aria-current={active === i}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                active === i
                  ? "w-6 bg-primary shadow-[0_0_10px_rgba(245,130,31,0.8)]"
                  : "w-2 bg-white/20",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// `desk` lines only show from md up, so the phone card stays compact
const TERMINAL_LINES = [
  { text: "$ enroll --track security+", tone: "text-white/90" },
  { text: "✓ Threats & vulnerabilities", tone: "text-emerald-300/90" },
  { text: "✓ Secure architecture", tone: "text-emerald-300/90", desk: true },
  { text: "✓ Incident response & forensics", tone: "text-emerald-300/90", desk: true },
  { text: "➜ Certification-ready", tone: "font-semibold text-primary" },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  return (
    <div
      ref={ref}
      dir="ltr"
      aria-hidden
      className="overflow-hidden rounded-2xl bg-[#03040d]/85 text-start font-code text-[11.5px] leading-relaxed md:text-[12.5px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10"
    >
      <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ms-3 text-[11px] text-white/35">
          training — al-salam
        </span>
      </div>
      <div className="space-y-1.5 p-4 md:p-5">
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={line.text}
            className={cn(
              "transition-all duration-500",
              line.tone,
              line.desk && "max-md:hidden",
              inView ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
            style={{ transitionDelay: `${250 + i * 420}ms` }}
          >
            {line.text}
          </div>
        ))}
        <span className="inline-block h-4 w-2 translate-y-0.5 bg-primary/90 animate-caret" />
      </div>
    </div>
  );
}

function Radar({ label }: { label: string }) {
  return (
    <div className="relative grid min-h-32 flex-1 place-items-center overflow-hidden md:h-36 md:flex-none rounded-2xl bg-[#04050f]/60 ring-1 ring-inset ring-white/[0.06]">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      {[0, 0.8, 1.6].map((d) => (
        <span
          key={d}
          aria-hidden
          className="absolute h-24 w-24 rounded-full border border-primary/40 animate-ping-soft"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <span className="relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-amber to-primary text-[#170b02] shadow-[0_0_30px_-2px_rgba(245,130,31,0.8)]">
        <MapPin className="h-5 w-5" />
      </span>
      <span className="chip absolute inset-x-0 bottom-3 mx-auto w-fit bg-black/40">
        {label}
      </span>
    </div>
  );
}

function MonthGrid({
  months,
  nowLabel,
}: {
  months: string[];
  nowLabel: string;
}) {
  // Highlight the visitor's current month (set after mount to avoid a server/client mismatch)
  const [current, setCurrent] = useState<number | null>(null);
  useEffect(() => setCurrent(new Date().getMonth()), []);

  return (
    <div aria-hidden className="grid flex-1 grid-cols-4 grid-rows-3 gap-2 md:flex-none">
      {months.map((m, i) =>
        current === i ? (
          <div
            key={m}
            className="relative grid place-items-center rounded-lg bg-primary/20 py-2 text-center text-[11px] font-semibold text-white shadow-[inset_0_0_0_1px_rgba(245,130,31,0.7),0_0_22px_-4px_rgba(245,130,31,0.7)]"
          >
            {m}
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-1.5 text-[9px] font-bold leading-4 text-[#170b02]">
              {nowLabel}
            </span>
          </div>
        ) : (
          <div
            key={m}
            className="month-cell grid place-items-center rounded-lg py-2 text-center text-[11px] font-medium"
            style={{ "--i": i } as CSSProperties}
          >
            {m}
          </div>
        ),
      )}
    </div>
  );
}

const GROWTH_PATH =
  "M0,104 C40,100 62,88 92,84 S142,72 168,58 S222,38 252,28 S290,14 314,10";

function GrowthChart() {
  return (
    <div
      aria-hidden
      dir="ltr"
      className="relative min-h-28 flex-1 overflow-hidden rounded-2xl md:h-32 md:flex-none bg-[#04050f]/60 ring-1 ring-inset ring-white/[0.06]"
    >
      <div className="absolute inset-0 bg-grid opacity-50" />
      <svg
        viewBox="0 0 320 128"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="growth-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6366f1" />
            <stop offset="1" stopColor="#f5821f" />
          </linearGradient>
          <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(245,130,31,0.32)" />
            <stop offset="1" stopColor="rgba(245,130,31,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${GROWTH_PATH} L314,128 L0,128 Z`}
          fill="url(#growth-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.9 }}
        />
        <motion.path
          d={GROWTH_PATH}
          fill="none"
          stroke="url(#growth-stroke)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <motion.span
        className="absolute end-[2%] top-[4%] h-3 w-3 rounded-full bg-brand-amber shadow-[0_0_16px_4px_rgba(245,130,31,0.8)]"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.7, type: "spring", stiffness: 300, damping: 15 }}
      />
    </div>
  );
}
