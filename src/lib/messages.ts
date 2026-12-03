// Messages from the "Send a message" form. The limits here mirror firestore.rules: change both together.
import type { Lang } from "@/lib/site";

export const MESSAGES = "messages";

export const MESSAGE_LIMITS = { name: 80, phone: 30, major: 60, course: 60, message: 2000 };

export type ContactMessage = {
  id: string;
  fullName: string;
  phone: string;
  major: string;
  course: string;
  message: string;
  lang: Lang;
  read: boolean;
  createdAt: Date;
};
