"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/lang-context";
import { WhatsAppIcon } from "@/components/fx/icons";
import { WA_MESSAGES, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Always-available WhatsApp button in the bottom corner. */
export function FloatingWhatsApp() {
  const { lang, isArabic } = useLanguage();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  const label = isArabic ? "تحدّث معنا على واتساب" : "Chat with us on WhatsApp";

  return (
    <a
      href={whatsappLink(WA_MESSAGES.general[lang])}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "group fixed bottom-5 end-5 z-40 flex items-center gap-3 transition-all duration-700 ease-out md:bottom-7 md:end-7",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <span className="glass pointer-events-none hidden translate-x-2 rounded-full px-4 py-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 rtl:-translate-x-2 rtl:group-hover:translate-x-0 md:block">
        {label}
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#2be071] to-[#128c7e] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.65)] transition-transform duration-300 group-hover:scale-110">
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#25d366] animate-ping-soft" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
