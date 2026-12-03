"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import {
  Archive,
  CalendarDays,
  Download,
  GraduationCap,
  Inbox,
  KanbanSquare,
  Loader2,
  LogOut,
  Mail,
  MessageSquareText,
  Search,
  Sparkles,
  Table2,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { auth, db } from "@/lib/firebase";
import {
  latinDigits,
  normalizePhone,
  REGISTRATIONS,
  STATUSES,
  STATUS_COLORS,
  STATUS_LABELS,
  isOlder,
  toStatus,
  type Registration,
  type Status,
} from "@/lib/registrations";
import { MESSAGES } from "@/lib/messages";
import { cn } from "@/lib/utils";
import { Avatar, ContactLinks, CONTROL, formatDate, formatPhone, relativeDay } from "./bits";
import { ADMIN_COPY, type AdminCopy } from "./copy";
import { Details } from "./details";
import { LoginForm } from "./login";
import { MessagesList, useMessages } from "./messages";
import { SectionTables, SectionTitle, type Section } from "./table";

type Sort = keyof AdminCopy["sort"];
// Older students are kept on their own tab, away from the day-to-day list
type Tab = "current" | "older" | "messages";

const Logo = ({ className }: { className?: string }) => (
  <Image src="/images/logo-mark.png" alt="" width={72} height={72} draggable={false} className={className} />
);

/** Staff dashboard: email sign-in, then a live view of every registration. */
export function Dashboard() {
  const { lang, isArabic, toggle } = useLanguage();
  const t = ADMIN_COPY[lang];

  // undefined = still checking the saved session
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [error, setError] = useState<"denied" | "load" | "save" | null>(null);
  // true while a new staff account is being set up: access isn't checked until it is finished
  const [joining, setJoining] = useState(false);

  useEffect(() => onAuthStateChanged(auth(), setUser), []);

  const [items, setItems] = useState<Registration[] | null>(null);

  // Live updates: whatever one staff member changes, everyone sees at once
  useEffect(() => {
    setItems(null);
    if (!user || joining) return;
    setError(null);
    return onSnapshot(
      query(collection(db(), REGISTRATIONS), orderBy("createdAt", "desc")),
      (snap) =>
        setItems(
          snap.docs.map((d) => {
            const data = d.data({ serverTimestamps: "estimate" });
            return {
              ...(data as Omit<Registration, "id" | "createdAt" | "notes" | "status">),
              id: d.id,
              status: toStatus(data.status),
              createdAt: (data.createdAt as Timestamp).toDate(),
              notes: data.notes ?? [],
            };
          })
        ),
      (e) => {
        // "Not staff" is an expected answer, shown on screen; only real failures are logged as errors
        if (e.code !== "permission-denied") console.error("Loading registrations failed", e);
        setError(e.code === "permission-denied" ? "denied" : "load");
      }
    );
  }, [user, joining]);

  // One place for every write, so a failed save is always reported
  const save = async (write: Promise<unknown>) => {
    setError(null);
    try {
      await write;
    } catch (e) {
      console.error("Saving failed", e);
      setError("save");
    }
  };
  const ref = (id: string) => doc(db(), REGISTRATIONS, id);
  const setStatus = (id: string, status: Status) => save(updateDoc(ref(id), { status }));
  const addNote = (id: string, text: string) =>
    save(updateDoc(ref(id), { notes: arrayUnion({ text, by: user?.email ?? "", at: Date.now() }) }));
  const remove = (id: string) => save(deleteDoc(ref(id)));

  const inbox = useMessages(!!user && !joining);
  const setRead = (id: string, read: boolean) => save(updateDoc(doc(db(), MESSAGES, id), { read }));
  const removeMessage = (id: string) => save(deleteDoc(doc(db(), MESSAGES, id)));

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [view, setView] = useState<"board" | "table">("table");
  const [column, setColumn] = useState<Status>("new"); // in the board, small screens show one section at a time
  const [tab, setTab] = useState<Tab>("current");
  const [openId, setOpenId] = useState<string | null>(null);

  const shown = useMemo(() => {
    const q = latinDigits(search.trim().toLowerCase());
    const digits = q.replace(/\s/g, ""); // numbers are shown with spaces, stored without
    const list = (items ?? []).filter(
      (r) => !q || r.fullName.toLowerCase().includes(q) || r.phone.includes(digits)
    );
    const compare: Record<Sort, (a: Registration, b: Registration) => number> = {
      newest: (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      oldest: (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
      name: (a, b) => a.fullName.localeCompare(b.fullName, lang),
    };
    return list.sort(compare[sort]);
  }, [items, search, sort, lang]);

  const open = items?.find((r) => r.id === openId) ?? null;

  if (!user || joining || error === "denied") {
    return (
      <div dir={isArabic ? "rtl" : "ltr"} className="grid min-h-screen place-items-center p-5">
        <div className="rise-in glass-card border-beam w-full max-w-sm rounded-3xl p-7 text-center sm:p-8">
          <Logo className="mx-auto mb-4 h-16 w-16" />
          <h1 className="font-display text-2xl font-semibold text-white">{t.title}</h1>
          {user === undefined ? (
            <Loader2 className="mx-auto mt-8 h-7 w-7 animate-spin text-primary" />
          ) : user && !joining ? (
            <>
              <p className="mt-3 text-sm text-muted-foreground">{t.denied}</p>
              <p dir="ltr" className="mt-2 text-sm text-white/80">
                {user.email}
              </p>
              <button
                type="button"
                onClick={() => signOut(auth()).then(() => setError(null))}
                className="btn-glow mt-7 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold"
              >
                {t.signOut}
              </button>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm text-muted-foreground">{t.staffOnly}</p>
              <LoginForm t={t} onBusy={setJoining} />
            </>
          )}
          {user !== undefined && (
            <button type="button" onClick={toggle} className="mt-4 text-sm text-muted-foreground hover:text-white">
              {isArabic ? "English" : "العربية"}
            </button>
          )}
        </div>
      </div>
    );
  }

  const weekAgo = Date.now() - 7 * 86_400_000;
  const current = items?.filter((r) => !isOlder(r));
  const stats = [
    { label: t.total, value: current?.length, icon: Users, color: "#a5b4fc" },
    { label: t.newCount, value: current?.filter((r) => r.status === "new").length, icon: Sparkles, color: STATUS_COLORS.new },
    { label: t.week, value: current?.filter((r) => r.createdAt.getTime() > weekAgo).length, icon: CalendarDays, color: STATUS_COLORS.contacted },
    { label: t.enrolled, value: current?.filter((r) => r.status === "enrolled").length, icon: GraduationCap, color: STATUS_COLORS.enrolled },
  ];
  const tabs = [
    { key: "current" as const, label: t.current, icon: Users, count: current?.length },
    { key: "older" as const, label: t.older, icon: Archive, count: items && items.length - current!.length },
    { key: "messages" as const, label: t.messages, icon: Mail, count: inbox.items?.length },
  ];
  const unread = inbox.items?.filter((m) => !m.read).length ?? 0;
  const term = latinDigits(search.trim().toLowerCase());
  const shownMessages =
    inbox.items?.filter(
      (m) => !term || m.fullName.toLowerCase().includes(term) || normalizePhone(m.phone).includes(term.replace(/\s/g, ""))
    ) ?? null;
  const inMessages = tab === "messages";
  // What this tab lists, and how many search results are waiting on the other one
  const inTab = shown.filter((r) => isOlder(r) === (tab === "older"));
  const elsewhere = inMessages ? 0 : shown.length - inTab.length;
  const otherTab = tabs[tab === "current" ? 1 : 0];

  const statusSelect = (r: Registration, className?: string) => (
    <select
      value={r.status}
      aria-label={t.status}
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => setStatus(r.id, e.target.value as Status)}
      className={cn(CONTROL, "h-10 cursor-pointer rounded-full font-semibold", className)}
      style={{
        color: STATUS_COLORS[r.status],
        backgroundColor: `${STATUS_COLORS[r.status]}1a`,
        borderColor: `${STATUS_COLORS[r.status]}55`,
      }}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s} className="bg-[#0d1030] text-white">
          {STATUS_LABELS[s][lang]}
        </option>
      ))}
    </select>
  );

  const lastNote = (r: Registration) => r.notes[r.notes.length - 1]?.text;

  const emptyState = (
    <div className="flex flex-col items-center gap-2 py-10 text-sm text-white/30">
      <Inbox className="h-7 w-7" />
      {t.empty}
    </div>
  );

  const sections: (Section & { key: Status })[] = STATUSES.map((s) => ({
    key: s,
    label: STATUS_LABELS[s][lang],
    color: STATUS_COLORS[s],
    list: inTab.filter((r) => r.status === s),
  }));

  const card = (r: Registration) => (
    <li
      key={r.id}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", r.id)}
      onClick={() => setOpenId(r.id)}
      className="rise-in flex cursor-pointer flex-col rounded-2xl border border-white/10 bg-[#11143a] p-3.5 transition-colors hover:border-primary/50 hover:bg-[#151945]"
    >
      <div className="flex items-center gap-3">
        <Avatar name={r.fullName} status={r.status} />
        <div className="min-w-0 flex-1">
          <button type="button" className="block w-full truncate text-start text-[15px] font-semibold leading-6 text-white">
            {r.fullName}
          </button>
          <p className="truncate text-xs leading-5 text-muted-foreground">{r.major}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <bdi dir="ltr" className="text-sm font-medium tabular-nums text-white/90">
          {formatPhone(r.phone)}
        </bdi>
        <time className="shrink-0 text-xs text-muted-foreground" title={formatDate(r.createdAt, lang)}>
          {relativeDay(r.createdAt, lang)}
        </time>
      </div>
      {lastNote(r) && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-200/[0.07] px-2.5 py-2 text-xs leading-5 text-amber-100/90">
          <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-2 break-words">{lastNote(r)}</span>
        </p>
      )}
      <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.07] pt-3">
        {statusSelect(r, "min-w-0 flex-1 px-2.5 md:text-[13px]")}
        <ContactLinks item={r} t={t} />
      </div>
    </li>
  );

  const exportCsv = () => {
    const head = [t.name, t.phone, t.major, t.status, t.date, t.message, t.notes];
    const rows = inTab.map((r) => [
      r.fullName,
      r.phone,
      r.major,
      STATUS_LABELS[r.status][lang],
      r.createdAt.toLocaleString("en-GB"),
      r.message,
      r.notes.map((n) => n.text).join(" | "),
    ]);
    // A leading tab stops Excel from running a cell as a formula (and from dropping the "+" of phones)
    const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `\t${v}` : v).replace(/"/g, '""')}"`;
    const csv = [head, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="relative isolate min-h-screen touch-manipulation px-3 py-4 sm:px-4 md:px-8 md:py-7">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(99,102,241,0.16),transparent)]" />

      <div className="mx-auto max-w-[1600px]">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Logo className="h-11 w-11 shrink-0 md:h-12 md:w-12" />
            <div className="min-w-0">
              <h1 className="flex items-center gap-2.5 font-display text-xl font-semibold text-white md:text-2xl">
                {t.title}
                {items !== null && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping-soft" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    {t.live}
                  </span>
                )}
              </h1>
              <p className="truncate text-xs text-muted-foreground">
                <bdi dir="ltr">{user.email}</bdi>
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={toggle} className={CONTROL}>
              {isArabic ? "EN" : "عربي"}
            </button>
            <button type="button" onClick={() => signOut(auth())} className={cn(CONTROL, "inline-flex items-center gap-2")}>
              <LogOut className="h-4 w-4 rtl:-scale-x-100" />
              {t.signOut}
            </button>
          </div>
        </header>

        <nav className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-white/[0.025] p-1.5 sm:inline-grid sm:grid-cols-3">
          {tabs.map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-current={tab === key ? "page" : undefined}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm transition-colors sm:px-5",
                key === "messages" && "max-sm:col-span-2",
                tab === key ? "bg-white/[0.12] font-semibold text-white" : "text-white/55 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0 max-sm:hidden" />
              <span className="truncate">{label}</span>
              {/* new messages stand out in orange; otherwise the total */}
              {key === "messages" && unread > 0 ? (
                <span className="rounded-full bg-primary px-2 text-xs font-bold tabular-nums text-[#170b02]">{unread}</span>
              ) : (
                <span className="rounded-full bg-white/10 px-2 text-xs tabular-nums">{count ?? "…"}</span>
              )}
            </button>
          ))}
        </nav>

        {tab === "older" && <p className="mt-3 text-sm text-muted-foreground">{t.olderHint}</p>}

        <dl className={cn("mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4", tab !== "current" && "hidden")}>
          {stats.map(({ label, value, icon: Icon, color }, i) => (
            <div
              key={label}
              className="rise-in flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3.5 md:gap-4 md:p-5"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl md:h-12 md:w-12" style={{ color, background: `${color}1f` }}>
                <Icon className="h-5 w-5 md:h-6 md:w-6" />
              </span>
              <div className="flex min-w-0 flex-col">
                <dt className="order-2 truncate text-xs text-muted-foreground md:text-sm">{label}</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums leading-tight text-white md:text-3xl">{value ?? "…"}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.025] p-2">
          <label className="relative min-w-full flex-1 sm:min-w-[240px]">
            <Search className="pointer-events-none absolute start-3 top-3.5 h-4 w-4 text-white/40" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.search}
              aria-label={t.search}
              className={cn(CONTROL, "w-full ps-9")}
            />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort" className={cn(CONTROL, "flex-1 sm:flex-none", inMessages && "hidden")}>
            {(Object.keys(t.sort) as Sort[]).map((s) => (
              <option key={s} value={s}>
                {t.sort[s]}
              </option>
            ))}
          </select>
          <div className={cn("flex h-11 rounded-xl border border-white/10 p-1", inMessages && "hidden")}>
            {(["table", "board"] as const).map((v) => {
              const Icon = v === "board" ? KanbanSquare : Table2;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 text-sm transition-colors",
                    view === v ? "bg-primary font-semibold text-[#170b02]" : "text-white/70 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {t[v]}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={exportCsv}
            disabled={!inTab.length}
            className={cn(CONTROL, "inline-flex flex-1 items-center justify-center gap-2 disabled:opacity-40 sm:flex-none", inMessages && "hidden")}
          >
            <Download className="h-4 w-4" />
            {t.export}
          </button>
        </div>

        {search.trim() && elsewhere > 0 && (
          <button
            type="button"
            onClick={() => setTab(otherTab.key)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/[0.06] px-4 py-3 text-sm text-white hover:bg-primary/[0.12]"
          >
            <otherTab.icon className="h-4 w-4 text-primary" />
            {t.matchesIn(otherTab.label, elsewhere)}
          </button>
        )}

        {(error === "load" || error === "save") && (
          <p role="alert" className="mt-4 rounded-xl bg-red-500/10 p-4 text-sm text-red-300 ring-1 ring-red-500/30">
            {error === "load" ? t.loadFailed : t.saveFailed}
          </p>
        )}

        {inMessages ? (
          <MessagesList
            items={shownMessages}
            failed={inbox.failed}
            searching={!!search.trim()}
            t={t}
            lang={lang}
            onRead={setRead}
            onDelete={removeMessage}
          />
        ) : items === null ? (
          error !== "load" && <Loader2 className="mx-auto mt-16 h-8 w-8 animate-spin text-primary" />
        ) : view === "board" ? (
          <>
            <div className="no-scrollbar -mx-3 mt-4 flex gap-2 overflow-x-auto px-3 xl:hidden">
              {sections.map(({ key, label, color, list }) => {
                const on = column === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setColumn(key)}
                    aria-pressed={on}
                    className={cn(
                      "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                      on ? "font-semibold text-white" : "border-white/10 text-white/60"
                    )}
                    style={on ? { borderColor: color, background: `${color}26` } : undefined}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                    {label}
                    <span className="rounded-full bg-white/10 px-2 text-xs tabular-nums">{list.length}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid gap-3 xl:mt-4 xl:grid-cols-4">
              {sections.map((section) => {
                const { key, label, color, list } = section;
                return (
                  <section
                    key={key}
                    aria-label={label}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const id = e.dataTransfer.getData("text/plain");
                      if (items.some((r) => r.id === id && r.status !== key)) setStatus(id, key);
                    }}
                    className={cn(
                      "min-w-0 xl:rounded-2xl xl:border-2 xl:border-t-[6px] xl:bg-[var(--tint)] xl:p-2.5",
                      column !== key && "max-xl:hidden"
                    )}
                    style={{ "--tint": `${color}1a`, borderColor: `${color}59`, borderTopColor: color } as React.CSSProperties}
                  >
                    <SectionTitle section={section} className="mb-2.5 px-1 max-xl:hidden" />
                    <ul className="grid gap-2.5 md:max-xl:grid-cols-2 lg:max-xl:grid-cols-3">{list.map(card)}</ul>
                    {!list.length && emptyState}
                  </section>
                );
              })}
            </div>
          </>
        ) : !inTab.length ? (
          emptyState
        ) : (
          <SectionTables
            // while searching, and in the archive, leave out the empty sections
            sections={search.trim() || tab === "older" ? sections.filter((s) => s.list.length) : sections}
            scope={tab}
            searching={!!search.trim()}
            t={t}
            lang={lang}
            sort={sort}
            onSort={setSort}
            onOpen={setOpenId}
            statusSelect={statusSelect}
          />
        )}
      </div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpenId(null)}>
        <SheetContent
          side={isArabic ? "left" : "right"}
          dir={isArabic ? "rtl" : "ltr"}
          className="w-full overflow-y-auto border-white/10 bg-[#0a0c26] sm:max-w-md"
        >
          {open && (
            <Details
              key={open.id}
              item={open}
              t={t}
              lang={lang}
              onStatus={(status) => setStatus(open.id, status)}
              onNote={(text) => addNote(open.id, text)}
              onDelete={() => {
                if (!window.confirm(t.confirmDelete)) return;
                setOpenId(null);
                remove(open.id);
              }}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
