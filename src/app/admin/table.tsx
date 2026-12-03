"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpDown, ChevronDown, MessageSquareText } from "lucide-react";
import type { Registration } from "@/lib/registrations";
import type { Lang } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Avatar, ContactLinks, formatDate, formatPhone, relativeDay } from "./bits";
import type { AdminCopy } from "./copy";

type Sort = keyof AdminCopy["sort"];

export type Section = { key: string; label: string; color: string; list: Registration[] };

/** How many students a section holds, on a solid badge of its colour. */
function Count({ section }: { section: Section }) {
  return (
    <span
      className="ms-auto min-w-[2rem] rounded-full px-2.5 py-0.5 text-center text-xs font-bold tabular-nums text-[#0b0d22]"
      style={{ background: section.color }}
    >
      {section.list.length}
    </span>
  );
}

const CLOSED_KEY = "admin:closed-sections";

/** Which lists are folded shut. Remembered until the browser tab is closed (sessionStorage). */
function useClosedSections() {
  // Only ever mounted in the browser (after the data has loaded), so reading storage here is safe
  const [closed, setClosed] = useState<string[]>(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(CLOSED_KEY) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const toggle = (id: string) => {
    const next = closed.includes(id) ? closed.filter((x) => x !== id) : [...closed, id];
    setClosed(next);
    try {
      sessionStorage.setItem(CLOSED_KEY, JSON.stringify(next));
    } catch {
      // storage blocked: the choice still applies until the page is reloaded
    }
  };
  return { closed, toggle };
}

/** The coloured title of a board column. */
export function SectionTitle({ section, className }: { section: Section; className?: string }) {
  return (
    <h2 className={cn("flex items-center gap-2.5 text-sm font-semibold text-white", className)}>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: section.color }} />
      {section.label}
      <Count section={section} />
    </h2>
  );
}

/**
 * One table per section, all with the same column widths so they line up. Each can be folded shut.
 * Below the md breakpoint each row turns into a small card (no sideways scrolling on phones).
 */
export function SectionTables({
  sections,
  scope,
  searching,
  t,
  lang,
  sort,
  onSort,
  onOpen,
  statusSelect,
}: {
  sections: Section[];
  /** Keeps the open/closed choice of each tab apart. */
  scope: string;
  /** While searching every list is open, so no match stays hidden. */
  searching: boolean;
  t: AdminCopy;
  lang: Lang;
  sort: Sort;
  onSort: (sort: Sort) => void;
  onOpen: (id: string) => void;
  statusSelect: (r: Registration, className?: string) => ReactNode;
}) {
  const { closed, toggle } = useClosedSections();
  const sortButton = (label: string, next: Sort) => (
    <button type="button" onClick={() => onSort(next)} className="inline-flex items-center gap-1.5 hover:text-white">
      {label}
      <ArrowUpDown className="h-3.5 w-3.5" />
    </button>
  );
  const th = "whitespace-nowrap px-4 py-2.5 text-start font-medium";
  const td = "px-4 py-3 max-md:p-0";

  return (
    <div className="mt-4 space-y-5">
      {sections.map((section) => {
        const { key, label, color, list } = section;
        const id = `${scope}:${key}`;
        const isOpen = list.length > 0 && (searching || !closed.includes(id));
        return (
          <section
            key={key}
            aria-label={label}
            className="overflow-hidden rounded-2xl border-2 bg-[#0b0e28]"
            style={{ borderColor: `${color}73` }}
          >
            <h2>
              <button
                type="button"
                onClick={() => toggle(id)}
                disabled={!list.length || searching}
                aria-expanded={isOpen}
                className="flex min-h-[3.25rem] w-full items-center gap-3 border-s-[6px] px-4 text-start text-base font-bold text-white transition-[filter] enabled:hover:brightness-125 disabled:cursor-default"
                style={{ borderInlineStartColor: color, background: `${color}38` }}
              >
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200",
                    !isOpen && "-rotate-90 rtl:rotate-90",
                    !list.length && "opacity-30"
                  )}
                />
                {label}
                <Count section={section} />
              </button>
            </h2>

            {isOpen && (
              <div className="rise-in md:overflow-x-auto" style={{ borderTop: `1px solid ${color}59` }}>
              <table className="w-full table-fixed text-sm max-md:block md:min-w-[960px]">
                <colgroup>
                  <col />
                  <col className="w-[160px]" />
                  <col className="w-[140px]" />
                  <col className="w-[140px]" />
                  <col className="w-[165px]" />
                  <col />
                  <col className="w-[124px]" />
                </colgroup>
                <thead className="max-md:hidden">
                  <tr className="border-b border-white/10 text-xs text-white/60" style={{ background: `${color}14` }}>
                    <th className={th}>{sortButton(t.name, "name")}</th>
                    <th className={th}>{t.phone}</th>
                    <th className={th}>{t.major}</th>
                    <th className={th}>{sortButton(t.date, sort === "newest" ? "oldest" : "newest")}</th>
                    <th className={th}>{t.status}</th>
                    <th className={th}>{t.notes}</th>
                    <th className={th} />
                  </tr>
                </thead>
                <tbody className="max-md:block">
                  {list.map((r) => {
                    const note = r.notes[r.notes.length - 1]?.text;
                    const date = formatDate(r.createdAt, lang);
                    const ago = relativeDay(r.createdAt, lang);
                    return (
                      <tr
                        key={r.id}
                        onClick={() => onOpen(r.id)}
                        className="cursor-pointer border-b border-white/[0.06] text-white/85 transition-colors last:border-0 even:bg-white/[0.02] hover:bg-primary/[0.07] max-md:grid max-md:grid-cols-[minmax(0,1fr)_auto] max-md:items-center max-md:gap-x-3 max-md:gap-y-3 max-md:p-3.5"
                      >
                        <td className={cn(td, "font-semibold text-white max-md:col-start-1 max-md:row-start-1")}>
                          <button type="button" className="flex w-full items-center gap-3 text-start">
                            <Avatar name={r.fullName} status={r.status} className="h-9 w-9 text-sm" />
                            <span className="min-w-0">
                              <span className="block truncate leading-6">{r.fullName}</span>
                              <span className="block truncate text-xs font-normal leading-5 text-muted-foreground md:hidden">
                                {r.major}
                              </span>
                            </span>
                          </button>
                        </td>
                        <td className={cn(td, "whitespace-nowrap font-medium tabular-nums max-md:col-start-1 max-md:row-start-2")}>
                          <bdi dir="ltr">{formatPhone(r.phone)}</bdi>
                        </td>
                        <td className={cn(td, "truncate text-white/70 max-md:hidden")}>{r.major}</td>
                        <td className={cn(td, "whitespace-nowrap max-md:col-start-2 max-md:row-start-1 max-md:text-end max-md:text-xs")}>
                          <span className="block">{date}</span>
                          {/* older than a week, the relative form is just the date again */}
                          {ago !== date && <span className="block text-xs text-muted-foreground">{ago}</span>}
                        </td>
                        <td className={cn(td, "max-md:col-start-1 max-md:row-start-3")}>{statusSelect(r, "w-full md:text-[13px]")}</td>
                        <td className={cn(td, "max-md:col-span-2 max-md:row-start-4", !note && "max-md:hidden")}>
                          {note ? (
                            <p className="flex items-start gap-2 text-xs leading-5 text-amber-100/85 max-md:rounded-xl max-md:bg-amber-200/[0.07] max-md:px-2.5 max-md:py-2">
                              <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span className="line-clamp-2 break-words">{note}</span>
                            </p>
                          ) : (
                            <span className="text-white/25">—</span>
                          )}
                        </td>
                        <td className={cn(td, "max-md:col-start-2 max-md:row-span-2 max-md:row-start-2 max-md:self-end")}>
                          <div className="flex justify-end gap-1.5">
                            <ContactLinks item={r} t={t} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
