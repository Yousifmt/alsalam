"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Reveal } from "@/components/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/fx/section-heading";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { WhatsAppIcon } from "@/components/fx/icons";
import { SITE, WA_MESSAGES, whatsappLink } from "@/lib/site";
import { IconBadge } from "./why-us";
import { HOME_COPY } from "./copy";

export function Faq() {
  const { lang } = useLanguage();
  const t = HOME_COPY[lang].faq;

  return (
    <section id="faq" className="relative py-16 md:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow={t.eyebrow} title={t.title} align="start" />
              <Reveal delay={200} className="hidden lg:block">
                <SpotlightCard className="mt-10 p-6 md:p-7">
                  <div className="flex items-center gap-4">
                    <IconBadge icon={MessageCircle} />
                    <h3 className="font-display text-lg font-semibold text-white">{t.side.title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{t.side.body}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(WA_MESSAGES.general[lang])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glow inline-flex h-12 flex-auto items-center whitespace-nowrap justify-center gap-2 rounded-full px-5 text-sm font-semibold"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {t.side.cta}
                    </a>
                    <a
                      href={SITE.phoneHref}
                      className="btn-glass inline-flex h-12 flex-auto items-center whitespace-nowrap justify-center gap-2 rounded-full px-5 text-sm font-medium"
                    >
                      <Phone className="h-4 w-4" />
                      {t.side.call}
                    </a>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
              {t.items.map((item, i) => (
                <Reveal key={item.q} delay={i * 60}>
                  <AccordionItem
                    value={`item-${i}`}
                    className="rounded-2xl border-0 bg-white/[0.03] px-5 ring-1 ring-inset ring-white/[0.08] transition-all duration-300 hover:bg-white/[0.05] data-[state=open]:bg-white/[0.06] data-[state=open]:ring-primary/40 md:px-7"
                  >
                    <AccordionTrigger className="gap-4 py-5 text-start font-display text-base font-medium text-white hover:no-underline md:text-lg [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-[15px] leading-relaxed text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                </Reveal>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
