// src/components/header.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Instagram, Linkedin, Menu, Phone, X } from "lucide-react";
import { useLanguage, type Lang } from "@/components/lang-context";
import { Aurora } from "@/components/fx/aurora";
import { TikTokIcon, WhatsAppIcon } from "@/components/fx/icons";
import { SITE, WA_MESSAGES, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", labelEn: "Home", labelAr: "الرئيسية" },
  { href: "/courses", labelEn: "Courses", labelAr: "الدورات" },
  { href: "/contact", labelEn: "Contact", labelAr: "تواصل معنا" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const pathname = usePathname() || "/";
  const { lang, isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // "Scrolled" = a 24px marker at the very top of the page has left the screen.
  // An observer instead of a scroll listener: no work on every scroll frame.
  const topMarker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = topMarker.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const registerHref = whatsappLink(WA_MESSAGES.register[lang]);
  const cta = isArabic ? "سجّل الآن" : "Register now";

  return (
    <>
      <div ref={topMarker} aria-hidden className="pointer-events-none absolute left-0 top-0 h-6 w-px" />
      {/* The bar stays LTR (logo on the left) in both languages */}
      <header dir="ltr" className="fixed inset-x-0 top-0 z-50">
        <div className={cn("container transition-[padding] duration-500", scrolled ? "pt-2 md:pt-3" : "pt-3 md:pt-5")}>
          <div
            className={cn(
              "flex h-14 items-center justify-between gap-3 rounded-full pe-2 ps-2 transition-all duration-500 md:h-16 md:ps-3",
              scrolled || open ? "glass-nav" : "bg-transparent"
            )}
          >
            {/* Logo (always English) */}
            <Link href="/" className="group flex items-center gap-2.5 rounded-full pe-2 md:gap-3" aria-label="Al-Salam Training Centre — Home">
              <span className="relative grid h-10 w-10 place-items-center md:h-11 md:w-11">
                <span className="absolute inset-0 rounded-full bg-primary/40 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={44}
                  height={44}
                  priority
                  draggable={false}
                  className="relative h-full w-full transition-transform duration-700 ease-out group-hover:rotate-[360deg]"
                />
              </span>
              <span lang="en" className="leading-tight">
                <span className="block font-display text-[15px] font-semibold tracking-tight text-white">Al-Salam</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:tracking-[0.24em]">Training Centre</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              dir={isArabic ? "rtl" : "ltr"}
              className="hidden items-center gap-1 md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {NAV.map((item) => {
                const active = isActive(item.href);
                const pill = hovered ? hovered === item.href : active;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHovered(item.href)}
                    className={cn(
                      "relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      active ? "text-white" : "text-white/65 hover:text-white"
                    )}
                  >
                    {pill && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {isArabic ? item.labelAr : item.labelEn}
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_8px_rgba(245,130,31,0.9)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <LangToggle className="hidden sm:flex" />
              <LangSwitchCompact className="sm:hidden" />
              <a
                href={registerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow hidden h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold sm:inline-flex md:h-11"
              >
                {cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="btn-glass grid h-10 w-10 place-items-center rounded-full md:hidden"
                aria-label={open ? (isArabic ? "إغلاق القائمة" : "Close menu") : isArabic ? "فتح القائمة" : "Open menu"}
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <MobileMenu
            lang={lang}
            isActive={isActive}
            registerHref={registerHref}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function LangToggle({ className }: { className?: string }) {
  const { lang, set } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Language / اللغة"
      className={cn(
        "flex h-10 items-center rounded-full bg-white/[0.05] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] md:h-11",
        className
      )}
    >
      {(["en", "ar"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => set(l)}
          aria-pressed={lang === l}
          className={cn(
            "relative isolate h-8 rounded-full px-3 text-xs font-semibold transition-colors duration-300 md:h-9",
            lang === l ? "text-[#170b02]" : "text-white/70 hover:text-white"
          )}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-brand-amber to-primary shadow-[0_4px_16px_-4px_rgba(245,130,31,0.8)]"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          {l === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
}

/** Phones: one button labelled with the other language, so the logo keeps its room. */
function LangSwitchCompact({ className }: { className?: string }) {
  const { lang, set } = useLanguage();
  const next = lang === "en" ? "ar" : "en";
  return (
    <button
      type="button"
      onClick={() => set(next)}
      lang={next}
      aria-label={next === "ar" ? "التبديل إلى العربية" : "Switch to English"}
      className={cn("btn-glass h-10 rounded-full px-3.5 text-xs font-semibold text-white", className)}
    >
      {next === "ar" ? "عربي" : "EN"}
    </button>
  );
}

function MobileMenu({
  lang,
  isActive,
  registerHref,
  onClose,
}: {
  lang: Lang;
  isActive: (href: string) => boolean;
  registerHref: string;
  onClose: () => void;
}) {
  const isArabic = lang === "ar";
  const socials = [
    { href: SITE.instagram.href, label: "Instagram", Icon: Instagram },
    { href: SITE.linkedin.href, label: "LinkedIn", Icon: Linkedin },
    { href: SITE.tiktok.href, label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <motion.div
      key="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed inset-0 z-[45] md:hidden"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 bg-[#05061a]/95 backdrop-blur-2xl" onClick={onClose} />
      <Aurora soft />

      <nav className="relative flex h-full flex-col px-6 pb-10 pt-28">
        {NAV.map((item, i) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: EASE }}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl font-semibold",
                isActive(item.href) ? "text-white" : "text-white/60"
              )}
            >
              {isArabic ? item.labelAr : item.labelEn}
              <ArrowUpRight className={cn("h-6 w-6", isActive(item.href) ? "text-primary" : "text-white/30", "rtl:-scale-x-100")} />
            </Link>
          </motion.div>
        ))}

        <motion.div
          className="mt-auto space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
        >
          <a
            href={registerHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-semibold"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {isArabic ? "سجّل عبر واتساب" : "Register on WhatsApp"}
          </a>
          <a
            href={SITE.phoneHref}
            className="btn-glass flex h-14 w-full items-center justify-center gap-2 rounded-full text-base font-medium"
          >
            <Phone className="h-5 w-5" />
            {isArabic ? `اتصل على ${SITE.phone}` : `Call ${SITE.phone}`}
          </a>
          <div className="flex items-center justify-center gap-3 pt-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="btn-glass grid h-11 w-11 place-items-center rounded-full text-white/80"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>
      </nav>
    </motion.div>
  );
}
