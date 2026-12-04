// Shape of a student registration. The limits here mirror firestore.rules: change both together.
import type { Lang } from "@/lib/site";

export const REGISTRATIONS = "registrations";

export const STATUSES = ["new", "contacted", "enrolled", "closed"] as const;
export type Status = (typeof STATUSES)[number];

/** A stored status that no longer has a section (the old "interested") counts as contacted. */
export const toStatus = (value: unknown): Status => STATUSES.find((s) => s === value) ?? "contacted";

export const STATUS_LABELS: Record<Status, Record<Lang, string>> = {
  new: { ar: "جديد", en: "New" },
  contacted: { ar: "تم التواصل", en: "Contacted" },
  enrolled: { ar: "مسجّل", en: "Enrolled" },
  closed: { ar: "غير مهتم", en: "Not interested" },
};

export const STATUS_COLORS: Record<Status, string> = {
  new: "#f5821f",
  contacted: "#60a5fa",
  enrolled: "#34d399",
  closed: "#94a3b8",
};

export const LIMITS = { name: 80, phone: 20, major: 60, message: 1000, note: 1000 };

// Both public forms fix Bahrain's code and take the 8 digits after it
export const COUNTRY_CODE = "+973";
export const LOCAL_PHONE = /^[0-9]{8}$/;

export type Note = { text: string; by: string; at: number };

export type Registration = {
  id: string;
  fullName: string;
  phone: string;
  major: string;
  message: string;
  lang: Lang;
  status: Status;
  createdAt: Date;
  notes: Note[];
};

/** Students move to the "older" section this many months after registering. */
export const OLDER_AFTER_MONTHS = 2;

export function isOlder({ createdAt }: Pick<Registration, "createdAt">, now = new Date()) {
  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - OLDER_AFTER_MONTHS);
  return createdAt < cutoff;
}

/** Turns Arabic and Persian keyboard digits (٠-٩, ۰-۹) into 0-9. */
export function latinDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

/** Latin digits, without spaces, dashes or brackets. */
export function normalizePhone(value: string) {
  return latinDigits(value).replace(/[\s\-().]/g, "");
}

/** Digits in the form wa.me expects: country code first, no "+" or leading zeros. */
export function whatsappNumber(phone: string) {
  const digits = normalizePhone(phone).replace(/\D/g, "").replace(/^00/, "");
  return digits.length === 8 ? `973${digits}` : digits;
}
