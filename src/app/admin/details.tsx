"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, GraduationCap, Phone, Trash2, type LucideIcon } from "lucide-react";
import { SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { LIMITS, STATUSES, STATUS_COLORS, STATUS_LABELS, type Registration, type Status } from "@/lib/registrations";
import type { Lang } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Avatar, ContactLinks, CONTROL, formatDateTime, formatPhone } from "./bits";
import type { AdminCopy } from "./copy";

/** Everything about one student: contact, status, their message and the staff notes. */
export function Details({
  item,
  t,
  lang,
  onStatus,
  onNote,
  onDelete,
}: {
  item: Registration;
  t: AdminCopy;
  lang: Lang;
  onStatus: (status: Status) => void;
  onNote: (text: string) => void;
  onDelete: () => void;
}) {
  const [note, setNote] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onNote(note.trim());
    setNote("");
  };

  const rows: [LucideIcon, string, React.ReactNode][] = [
    [Phone, t.phone, <bdi key="p" dir="ltr">{formatPhone(item.phone)}</bdi>],
    [GraduationCap, t.major, item.major],
    [CalendarDays, t.date, formatDateTime(item.createdAt.getTime(), lang)],
  ];
  const heading = "mb-2 text-xs font-semibold text-white/50";

  return (
    <div className="space-y-6 text-start">
      <SheetHeader className="space-y-4 pt-4 text-start sm:text-start">
        {/* pr-8 keeps clear of the panel's close button, which is on the right in both directions */}
        <div className="flex items-center gap-3 pr-8">
          <Avatar name={item.fullName} status={item.status} className="h-14 w-14 text-xl" />
          <div className="min-w-0">
            <SheetTitle className="break-words text-xl leading-snug text-white">{item.fullName}</SheetTitle>
            <p className="mt-0.5 text-sm text-muted-foreground">{item.major}</p>
          </div>
        </div>
        <SheetDescription asChild>
          <div className="flex gap-2">
            <ContactLinks item={item} t={t} wide />
          </div>
        </SheetDescription>
      </SheetHeader>

      <div>
        <h3 className={heading}>{t.status}</h3>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => {
            const on = item.status === s;
            const color = STATUS_COLORS[s];
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => !on && onStatus(s)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                  on ? "font-semibold text-white" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                )}
                style={on ? { borderColor: color, background: `${color}26` } : undefined}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {STATUS_LABELS[s][lang]}
              </button>
            );
          })}
        </div>
      </div>

      <dl className="divide-y divide-white/[0.07] rounded-2xl bg-white/[0.035] px-4">
        {rows.map(([Icon, label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
            <dt className="flex items-center gap-2 text-muted-foreground">
              <Icon className="h-4 w-4 text-primary" />
              {label}
            </dt>
            <dd className="text-end font-medium tabular-nums text-white">{value}</dd>
          </div>
        ))}
      </dl>

      {item.message && (
        <div>
          <h3 className={heading}>{t.message}</h3>
          <p className="whitespace-pre-wrap break-words rounded-2xl border-s-2 border-primary/60 bg-white/[0.035] p-4 text-sm leading-relaxed text-white">
            {item.message}
          </p>
        </div>
      )}

      <div>
        <h3 className={heading}>{t.notes}</h3>
        <form onSubmit={submit}>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={LIMITS.note}
            rows={3}
            placeholder={t.addNote}
            aria-label={t.addNote}
            className={cn(CONTROL, "h-auto w-full py-3 leading-relaxed")}
          />
          <button type="submit" disabled={!note.trim()} className="btn-glow mt-2 h-11 w-full rounded-full text-sm font-semibold disabled:opacity-50">
            {t.save}
          </button>
        </form>
        <ul className="mt-4 space-y-2">
          {[...item.notes].reverse().map((n, i) => (
            <li key={`${n.at}-${i}`} className="rounded-2xl bg-amber-200/[0.06] p-3.5 ring-1 ring-inset ring-amber-200/15">
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-white">{n.text}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">
                <bdi>{n.by}</bdi> · {formatDateTime(n.at, lang)}
              </p>
            </li>
          ))}
          {!item.notes.length && <li className="py-3 text-center text-sm text-white/30">{t.noNotes}</li>}
        </ul>
      </div>

      <div className="border-t border-white/10 pt-4">
        <button type="button" onClick={onDelete} className="inline-flex h-10 items-center gap-2 text-sm text-red-300 hover:text-red-200">
          <Trash2 className="h-4 w-4" />
          {t.delete}
        </button>
      </div>
    </div>
  );
}
