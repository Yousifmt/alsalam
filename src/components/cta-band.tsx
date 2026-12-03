"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/fx/section-heading";
import { Magnetic } from "@/components/fx/magnetic";
import { WhatsAppIcon } from "@/components/fx/icons";
import { SITE, WA_MESSAGES, whatsappLink } from "@/lib/site";

/** Closing call-to-action panel shared by several pages. */
export function CtaBand() {
  const { lang, isArabic } = useLanguage();
  const t = isArabic
    ? {
        eyebrow: "التسجيل مفتوح",
        title: "فصلك القادم يبدأ برسالة واحدة.",
        primary: "احجز عبر واتساب",
        secondary: `اتصل على ${SITE.phone}`,
        tertiary: "تفضّل الكتابة؟ أرسل لنا رسالة",
      }
    : {
        eyebrow: "Registration open",
        title: "Your next chapter starts with one message.",
        primary: "Reserve on WhatsApp",
        secondary: `Call ${SITE.phone}`,
        tertiary: "Prefer to write? Send us a message",
      };

  return (
    <section className="relative py-16 md:py-28" dir={isArabic ? "rtl" : "ltr"}>
      <div className="container">
        <Reveal>
          <div className="border-beam relative isolate overflow-hidden rounded-[32px] bg-[#0a0c26] px-5 py-14 text-center sm:px-12 md:py-24">
            <div aria-hidden className="absolute inset-0 -z-10">
              <div className="absolute -top-1/2 left-1/2 h-[140%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,130,31,0.22),transparent)]" />
              <div className="absolute -bottom-1/2 -left-1/4 h-full w-3/4 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.25),transparent)]" />
              <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={460}
                height={460}
                draggable={false}
                className="absolute -bottom-28 -end-24 w-[300px] opacity-[0.07] animate-spin-slower md:w-[420px]"
              />
            </div>

            <Eyebrow live>{t.eyebrow}</Eyebrow>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance font-display text-3xl font-semibold tracking-tight text-gradient-silver sm:text-5xl md:text-6xl md:leading-[1.05]">
              {t.title}
            </h2>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={whatsappLink(WA_MESSAGES.reserve[lang])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 text-base font-semibold sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.primary}
                </a>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={SITE.phoneHref}
                  className="btn-glass inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-8 text-base font-medium sm:w-auto"
                >
                  <Phone className="h-5 w-5" />
                  {t.secondary}
                </a>
              </Magnetic>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
            >
              {t.tertiary}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
