"use client";

import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { ContactCard } from "@/components/contact-card";
import { ContactForm } from "./contact-form";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/components/lang-context";
import { PageHero } from "@/components/fx/page-hero";
import { WhatsAppIcon } from "@/components/fx/icons";
import { SITE, WA_MESSAGES, whatsappLink } from "@/lib/site";

export default function ContactPage() {
  const { isArabic, lang } = useLanguage();

  const copy = isArabic
    ? {
        eyebrow: "تواصل",
        title: "تواصل معنا",
        subtitle: "نحن هنا لمساعدتك. تواصل عبر أي قناة أدناه أو عبّئ النموذج.",
        options: {
          callOnly: "اتصال",
          whatsapp: "واتساب",
          email: "البريد الإلكتروني",
          sendMsg: "أرسل رسالة",
          ig: "إنستغرام",
          li: "لينكدإن",
          formCta: "عبّئ النموذج",
        },
        location: "موقعنا",
        maps: "افتح في خرائط Google",
      }
    : {
        eyebrow: "Contact",
        title: "Get in Touch",
        subtitle: "We're here to help. Contact us through any of the channels below, or fill out the form.",
        options: {
          callOnly: "Call only",
          whatsapp: "WhatsApp Chat",
          email: "Email",
          sendMsg: "Send Message",
          ig: "Instagram",
          li: "LinkedIn",
          formCta: "Fill out our form",
        },
        location: "Our Location",
        maps: "Open in Google Maps",
      };

  const contactOptions = [
    { icon: Phone, title: copy.options.callOnly, value: SITE.phone, href: SITE.phoneHref },
    { icon: WhatsAppIcon, title: copy.options.whatsapp, value: `wa.me/${SITE.whatsappNumber}`, href: whatsappLink(WA_MESSAGES.general[lang]) },
    { icon: Mail, title: copy.options.email, value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Send, title: copy.options.sendMsg, value: copy.options.formCta, href: "#contact-form" },
    { icon: Instagram, title: copy.options.ig, value: SITE.instagram.handle, href: SITE.instagram.href },
    { icon: Linkedin, title: copy.options.li, value: SITE.linkedin.label, href: SITE.linkedin.href },
  ];

  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />

      {/* Contact options */}
      <section className="container">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactOptions.map((option, index) => (
            <Reveal key={option.title} delay={index * 80} className="h-full">
              <ContactCard Icon={option.icon} title={option.title} value={option.value} href={option.href} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + location */}
      <section className="container py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-5 lg:gap-8">
          <div id="contact-form" className="scroll-mt-28 lg:col-span-3">
            <Reveal className="h-full">
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-2">
            <Reveal delay={120} className="h-full">
              <div className="glass-card flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="p-6 md:p-8">
                  <h2 className="font-display text-2xl font-semibold text-white">{copy.location}</h2>
                  <address className="mt-5 flex gap-3 text-sm not-italic leading-relaxed text-muted-foreground">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>
                      {SITE.address[lang].map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </address>
                </div>
                <div className="relative mt-auto min-h-[280px] flex-1 overflow-hidden border-t border-white/[0.06]">
                  <iframe
                    src={SITE.mapsEmbed}
                    className="map-dark absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Al Salam Training Centre Location"
                  />
                  <a
                    href={SITE.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10"
                    aria-label={copy.maps}
                  />
                  <a
                    href={SITE.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow absolute bottom-4 start-4 z-20 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                  >
                    {copy.maps}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
