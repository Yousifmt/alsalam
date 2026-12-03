"use client";

// The "Send a message" inbox: live list of what visitors wrote on the contact page.
import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, type Timestamp } from "firebase/firestore";
import { Check, GraduationCap, Inbox, Loader2, Mail, Trash2, BookOpen } from "lucide-react";
import { db } from "@/lib/firebase";
import { MESSAGES, type ContactMessage } from "@/lib/messages";
import type { Lang } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ContactLinks, formatDateTime, formatPhone, relativeDay } from "./bits";
import type { AdminCopy } from "./copy";

export function useMessages(enabled: boolean) {
  const [items, setItems] = useState<ContactMessage[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setItems(null);
    setFailed(false);
    if (!enabled) return;
    return onSnapshot(
      query(collection(db(), MESSAGES), orderBy("createdAt", "desc")),
      (snap) =>
        setItems(
          snap.docs.map((d) => {
            const data = d.data({ serverTimestamps: "estimate" });
            return {
              ...(data as Omit<ContactMessage, "id" | "createdAt">),
              id: d.id,
              createdAt: (data.createdAt as Timestamp).toDate(),
            };
          })
        ),
      (e) => {
        // "Not staff" is already shown by the sign-in screen
        if (e.code !== "permission-denied") console.error("Loading messages failed", e);
        setFailed(true);
      }
    );
  }, [enabled]);

  return { items, failed };
}

export function MessagesList({
  items,
  failed,
  searching,
  t,
  lang,
  onRead,
  onDelete,
}: {
  items: ContactMessage[] | null;
  failed: boolean;
  searching: boolean;
  t: AdminCopy;
  lang: Lang;
  onRead: (id: string, read: boolean) => void;
  onDelete: (id: string) => void;
}) {
  if (failed)
    return (
      <p role="alert" className="mt-4 rounded-xl bg-red-500/10 p-4 text-sm text-red-300 ring-1 ring-red-500/30">
        {t.loadFailed}
      </p>
    );
  if (items === null) return <Loader2 className="mx-auto mt-16 h-8 w-8 animate-spin text-primary" />;
  if (!items.length)
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-sm text-white/30">
        <Inbox className="h-8 w-8" />
        {searching ? t.empty : t.noMessages}
      </div>
    );

  return (
    <ul className="mt-4 grid items-start gap-3 lg:grid-cols-2 2xl:grid-cols-3">
      {items.map((m) => (
        <li
          key={m.id}
          data-read={m.read}
          className={cn(
            "rise-in rounded-2xl border-2 p-4",
            m.read ? "border-white/10 bg-white/[0.02]" : "border-primary/60 bg-primary/[0.07]"
          )}
        >
          <div className="flex items-start gap-3">
            <span
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-full",
                m.read ? "bg-white/[0.07] text-white/50" : "bg-primary text-[#170b02]"
              )}
            >
              <Mail className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-[15px] font-semibold leading-6 text-white">{m.fullName}</h3>
              <p className="text-sm font-medium tabular-nums text-white/80">
                <bdi dir="ltr">{formatPhone(m.phone)}</bdi>
              </p>
            </div>
            <time className="shrink-0 text-xs text-muted-foreground" title={formatDateTime(m.createdAt.getTime(), lang)}>
              {relativeDay(m.createdAt, lang)}
            </time>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/75">
            <span className="chip">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              {m.major}
            </span>
            {m.course && (
              <span className="chip">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <bdi>{m.course === "Other" ? t.otherCourse : m.course}</bdi>
              </span>
            )}
          </div>

          <p dir="auto" className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-black/25 p-3.5 text-start text-sm leading-7 text-white">
            {m.message}
          </p>

          <div className="mt-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onRead(m.id, !m.read)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white/85 transition-colors hover:border-white/35"
            >
              <Check className={cn("h-4 w-4", m.read && "text-emerald-400")} />
              {m.read ? t.markUnread : t.markRead}
            </button>
            <button
              type="button"
              onClick={() => window.confirm(t.confirmDeleteMessage) && onDelete(m.id)}
              aria-label={`${t.deleteMessage} ${m.fullName}`}
              title={t.deleteMessage}
              className="grid h-10 w-10 place-items-center rounded-full text-red-300 transition-colors hover:bg-red-500/10"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <div className="ms-auto flex gap-1.5">
              <ContactLinks item={m} t={t} greeting={t.waReply(m.fullName)} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
