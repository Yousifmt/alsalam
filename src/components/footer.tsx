// src/components/footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { TikTokIcon, WhatsAppIcon } from "@/components/fx/icons";
import { SITE, WA_MESSAGES, whatsappLink } from "@/lib/site";

export default function Footer() {
  const { lang, isArabic } = useLanguage();
  const year = new Date().getFullYear();

  const t = isArabic
    ? {
        tagline: "نُمكّن المسيرات المهنية عبر تدريب معتمد.",
        explore: "روابط سريعة",
        links: [
          { href: "/", label: "الرئيسية" },
          { href: "/courses", label: "الدورات" },
          { href: "/contact", label: "تواصل معنا" },
        ],
        courses: "الدورات",
        contact: "تواصل معنا",
        whatsapp: "واتساب",
        location: "موقعنا",
        maps: "عرض على خرائط Google",
        rights: `© ${year} مركز السلام للتدريب. جميع الحقوق محفوظة.`,
        wordmark: "السلام",
      }
    : {
        tagline: "Empowering Careers Through Certified Training.",
        explore: "Quick Links",
        links: [
          { href: "/", label: "Home" },
          { href: "/courses", label: "Courses" },
          { href: "/contact", label: "Contact" },
        ],
        courses: "Courses",
        contact: "Contact Us",
        whatsapp: "WhatsApp",
        location: "Our Location",
        maps: "View on Google Maps",
        rights: `© ${year} Al-Salam Training Centre. All Rights Reserved.`,
        wordmark: "AL-SALAM",
      };

  const socials = [
    { href: SITE.instagram.href, label: "Instagram", Icon: Instagram },
    { href: SITE.linkedin.href, label: "LinkedIn", Icon: Linkedin },
    { href: SITE.tiktok.href, label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <footer dir={isArabic ? "rtl" : "ltr"} className="relative isolate overflow-hidden bg-[#04051a]">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div
        aria-hidden
        className="absolute -top-48 left-1/2 -z-10 h-96 w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,130,31,0.12),transparent)]"
      />

      <div className="container pb-24 pt-20 md:pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" dir="ltr">
              <Image src="/images/logo-mark.png" alt="Al-Salam Training Centre Logo" width={52} height={52} draggable={false} />
              <span lang="en" className="leading-tight">
                <span className="block font-display text-lg font-semibold text-white">Al-Salam</span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">Training Centre</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="btn-glass grid h-11 w-11 place-items-center rounded-full text-white/75 transition-colors hover:text-primary"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.explore}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {t.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold text-white">{t.courses}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/courses/comptia-a-plus" className="text-muted-foreground transition-colors hover:text-primary">
                  <bdi>CompTIA A+</bdi>
                </Link>
              </li>
              <li>
                <Link href="/courses/comptia-security-plus" className="text-muted-foreground transition-colors hover:text-primary">
                  <bdi>CompTIA Security+</bdi>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.contact}</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={SITE.phoneHref} className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
                    <Phone className="h-4 w-4" />
                  </span>
                  <bdi>{SITE.phone}</bdi>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(WA_MESSAGES.general[lang])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#25d366]/10 text-[#25d366] ring-1 ring-inset ring-[#25d366]/20">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  {t.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
                    <Mail className="h-4 w-4" />
                  </span>
                  <bdi className="break-all">{SITE.email}</bdi>
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.location}</h3>
            <address className="mt-5 flex gap-3 text-sm not-italic leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {SITE.address[lang].map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
            <a
              href={SITE.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
            >
              {t.maps}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </a>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div
          aria-hidden
          className="pointer-events-none mt-16 select-none whitespace-nowrap text-center font-display text-[length:min(13.5vw,13rem)] font-bold leading-[0.8] tracking-tighter text-transparent"
          style={{
            backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {t.wordmark}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-8 text-center text-xs text-muted-foreground md:flex-row md:pe-16 md:text-start">
          <p>{t.rights}</p>
          <p dir="ltr">Created by (Yousif Alazzawi)</p>
        </div>
      </div>
    </footer>
  );
}
