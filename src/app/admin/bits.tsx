"use client";

// Small pieces shared by the board, the table and the details panel.
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/fx/icons";
import { STATUS_COLORS, whatsappNumber, type Registration, type Status } from "@/lib/registrations";
import type { Lang } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { AdminCopy } from "./copy";

// 16px text on phones: anything smaller makes iPhones zoom in when a control is tapped
export const CONTROL =
  "h-11 rounded-xl border border-white/10 bg-[#0d1030] px-3 text-base text-white outline-none transition-colors hover:border-white/25 focus:border-primary/60 md:text-sm";

const locale = (lang: Lang) => (lang === "ar" ? "ar-BH-u-nu-latn" : "en-GB");

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(locale(lang), { day: "numeric", month: "short", year: "numeric" });

export const formatDateTime = (ms: number, lang: Lang) =>
  new Date(ms).toLocaleString(locale(lang), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** "today", "yesterday", "3 days ago"; older than a week shows the date. */
export function relativeDay(d: Date, lang: Lang) {
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.min(0, Math.round((start(d) - start(new Date())) / 86_400_000));
  if (days <= -7) return formatDate(d, lang);
  return new Intl.RelativeTimeFormat(locale(lang), { numeric: "auto" }).format(days, "day");
}

/** +97333334444 reads as +973 3333 4444. Other numbers are left as typed. */
export const formatPhone = (phone: string) => phone.replace(/^\+973(\d{4})(\d{4})$/, "+973 $1 $2");

/** The student's first letter in a circle tinted with their status colour. */
export function Avatar({ name, status, className }: { name: string; status: Status; className?: string }) {
  const color = STATUS_COLORS[status];
  return (
    // The letter is drawn with CSS so it isn't read or copied as part of the name
    <span
      aria-hidden
      data-initial={name.trim().charAt(0).toUpperCase()}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-semibold before:content-[attr(data-initial)]",
        className
      )}
      style={{ color, background: `${color}1f`, boxShadow: `inset 0 0 0 1px ${color}55` }}
    />
  );
}

export function ContactLinks({
  item,
  t,
  wide = false,
  greeting,
}: {
  item: Pick<Registration, "fullName" | "phone">;
  t: AdminCopy;
  wide?: boolean;
  /** First WhatsApp line; by default it is about the registration. */
  greeting?: string;
}) {
  const shape = wide ? "flex h-12 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-semibold" : "grid h-10 w-10 place-items-center rounded-full";
  return (
    <>
      <a
        href={`https://wa.me/${whatsappNumber(item.phone)}?text=${encodeURIComponent(greeting ?? t.waGreeting(item.fullName))}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.whatsapp} ${item.fullName}`}
        title={t.whatsapp}
        onClick={(e) => e.stopPropagation()}
        className={cn(shape, "shrink-0 bg-[#25d366]/15 text-[#3ee07a] transition-colors hover:bg-[#25d366]/30")}
      >
        <WhatsAppIcon className="h-4 w-4" />
        {wide && t.whatsapp}
      </a>
      <a
        href={`tel:${item.phone}`}
        aria-label={`${t.call} ${item.fullName}`}
        title={t.call}
        onClick={(e) => e.stopPropagation()}
        className={cn(shape, "shrink-0 bg-white/[0.07] text-white/85 transition-colors hover:bg-white/[0.15]")}
      >
        <Phone className="h-4 w-4" />
        {wide && t.call}
      </a>
    </>
  );
}
