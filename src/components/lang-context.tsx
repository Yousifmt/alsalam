"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Lang } from "@/lib/site";

export type { Lang };

type Ctx = {
  lang: Lang;
  isArabic: boolean;
  toggle: () => void;
  set: (l: Lang) => void;
};

const LanguageCtx = createContext<Ctx | null>(null);
const KEY = "lang";

function persist(lang: Lang) {
  const root = document.documentElement;
  root.setAttribute("lang", lang);
  root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {}
  // The server reads this cookie, so the next page load is rendered in the right language.
  document.cookie = `${KEY}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageProvider({
  children,
  initialLang = "en",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  // initialLang comes from the cookie on the server, so the first client render matches the HTML.
  const [lang, setLang] = useState<Lang>(initialLang);
  const checkedLegacy = useRef(false);

  useEffect(() => {
    if (!checkedLegacy.current) {
      checkedLegacy.current = true;
      // Visitors from before the cookie existed only have their choice in localStorage.
      const hasCookie = new RegExp(`(?:^|;\\s*)${KEY}=`).test(document.cookie);
      let saved: string | null = null;
      try {
        saved = window.localStorage.getItem(KEY);
      } catch {}
      if (!hasCookie && (saved === "ar" || saved === "en") && saved !== lang) {
        setLang(saved);
        return;
      }
    }
    persist(lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      isArabic: lang === "ar",
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
      set: setLang,
    }),
    [lang]
  );

  return <LanguageCtx.Provider value={value}>{children}</LanguageCtx.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageCtx);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
